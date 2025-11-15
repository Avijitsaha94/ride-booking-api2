import Ride from './ride.model';
import Driver from '../driver/driver.model';
import User from '../user/user.model';
import { ApiError } from '../../utils/ApiError';
import { RideStatus, DriverAvailability } from '../../types';

export class RideService {
  // Calculate fare based on distance (simplified)
  private calculateFare(distance: number): number {
    const baseFare = 50; // Base fare in BDT
    const perKmRate = 15; // Rate per km
    return baseFare + (distance * perKmRate);
  }

  // Calculate distance between two points (simplified)
  private calculateDistance(
    pickup: { latitude: number; longitude: number },
    dropoff: { latitude: number; longitude: number }
  ): number {
    // Using Haversine formula (simplified)
    const R = 6371; // Earth's radius in km
    const dLat = (dropoff.latitude - pickup.latitude) * (Math.PI / 180);
    const dLon = (dropoff.longitude - pickup.longitude) * (Math.PI / 180);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(pickup.latitude * (Math.PI / 180)) *
        Math.cos(dropoff.latitude * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  async createRide(riderId: string, rideData: any) {
    // Check if rider has any active ride
    const activeRide = await Ride.findOne({
      riderId,
      status: { $in: [RideStatus.REQUESTED, RideStatus.ACCEPTED, RideStatus.PICKED_UP, RideStatus.IN_TRANSIT] },
    });

    if (activeRide) {
      throw new ApiError(400, 'You already have an active ride');
    }

    // Calculate distance and fare if coordinates provided
    let distance = 0;
    let fare = 0;

    if (rideData.pickupCoordinates && rideData.dropoffCoordinates) {
      distance = this.calculateDistance(
        rideData.pickupCoordinates,
        rideData.dropoffCoordinates
      );
      fare = this.calculateFare(distance);
    } else {
      // Default values if coordinates not provided
      distance = 5; // Default 5 km
      fare = this.calculateFare(distance);
    }

    const ride = await Ride.create({
      ...rideData,
      riderId,
      distance,
      fare,
    });

    return ride;
  }

  async getRideById(rideId: string) {
    const ride = await Ride.findById(rideId);

    if (!ride) {
      throw new ApiError(404, 'Ride not found');
    }

    // Get rider and driver details
    const [rider, driver] = await Promise.all([
      User.findById(ride.riderId).select('-password'),
      ride.driverId ? User.findById(ride.driverId).select('-password') : null,
    ]);

    return {
      ...ride.toObject(),
      user: rider,
      driver,
    };
  }

  async getUserRides(userId: string, query: any = {}) {
    const { status, page = 1, limit = 10 } = query;

    const filter: any = { riderId: userId };

    if (status && status !== 'all') {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const [rides, total] = await Promise.all([
      Ride.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Ride.countDocuments(filter),
    ]);

    // Get driver details for each ride
    const ridesWithDriverData = await Promise.all(
      rides.map(async (ride) => {
        const driver = ride.driverId
          ? await User.findById(ride.driverId).select('-password')
          : null;
        return {
          ...ride.toObject(),
          driver,
        };
      })
    );

    return {
      data: ridesWithDriverData,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getDriverRides(driverId: string, query: any = {}) {
    const { status, page = 1, limit = 10 } = query;

    const filter: any = { driverId };

    if (status && status !== 'all') {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const [rides, total] = await Promise.all([
      Ride.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Ride.countDocuments(filter),
    ]);

    // Get rider details for each ride
    const ridesWithRiderData = await Promise.all(
      rides.map(async (ride) => {
        const rider = await User.findById(ride.riderId).select('-password');
        return {
          ...ride.toObject(),
          user: rider,
        };
      })
    );

    return {
      data: ridesWithRiderData,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getAllRides(query: any = {}) {
    const { status, search, page = 1, limit = 15 } = query;

    const filter: any = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const [rides, total] = await Promise.all([
      Ride.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Ride.countDocuments(filter),
    ]);

    // Get user and driver details
    const ridesWithDetails = await Promise.all(
      rides.map(async (ride) => {
        const [user, driver] = await Promise.all([
          User.findById(ride.riderId).select('-password'),
          ride.driverId ? User.findById(ride.driverId).select('-password') : null,
        ]);
        return {
          ...ride.toObject(),
          user,
          driver,
        };
      })
    );

    // Apply search filter
    let filteredRides = ridesWithDetails;
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      filteredRides = ridesWithDetails.filter(
        (ride) =>
          searchRegex.test(ride.pickupLocation) ||
          searchRegex.test(ride.dropoffLocation) ||
          (ride.user && searchRegex.test(ride.user.name)) ||
          (ride.driver && searchRegex.test(ride.driver.name))
      );
    }

    return {
      data: filteredRides,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getAvailableRides(driverId: string) {
    // Get requested rides
    const rides = await Ride.find({
      status: RideStatus.REQUESTED,
      driverId: null,
    }).sort({ createdAt: -1 });

    // Get rider details for each ride
    const ridesWithRiderData = await Promise.all(
      rides.map(async (ride) => {
        const rider = await User.findById(ride.riderId).select('-password');
        return {
          ...ride.toObject(),
          user: rider,
        };
      })
    );

    return ridesWithRiderData;
  }

  async acceptRide(rideId: string, driverId: string) {
    const ride = await Ride.findById(rideId);

    if (!ride) {
      throw new ApiError(404, 'Ride not found');
    }

    if (ride.status !== RideStatus.REQUESTED) {
      throw new ApiError(400, 'This ride cannot be accepted');
    }

    if (ride.driverId) {
      throw new ApiError(400, 'This ride has already been accepted by another driver');
    }

    // Check if driver has active ride
    const activeRide = await Ride.findOne({
      driverId,
      status: { $in: [RideStatus.ACCEPTED, RideStatus.PICKED_UP, RideStatus.IN_TRANSIT] },
    });

    if (activeRide) {
      throw new ApiError(400, 'You already have an active ride');
    }

    // Check driver availability
    const driver = await Driver.findOne({ userId: driverId });
    if (!driver || driver.availability !== DriverAvailability.ONLINE) {
      throw new ApiError(400, 'Driver must be online to accept rides');
    }

    // Update ride
    ride.driverId = driverId;
    ride.status = RideStatus.ACCEPTED;
    ride.acceptedAt = new Date();
    await ride.save();

    // Update driver availability to busy
    driver.availability = DriverAvailability.BUSY;
    await driver.save();

    return ride;
  }

  async updateRideStatus(rideId: string, status: RideStatus, userId: string) {
    const ride = await Ride.findById(rideId);

    if (!ride) {
      throw new ApiError(404, 'Ride not found');
    }

    // Validate status transition
    const validTransitions: { [key in RideStatus]?: RideStatus[] } = {
      [RideStatus.ACCEPTED]: [RideStatus.PICKED_UP, RideStatus.CANCELLED],
      [RideStatus.PICKED_UP]: [RideStatus.IN_TRANSIT, RideStatus.CANCELLED],
      [RideStatus.IN_TRANSIT]: [RideStatus.COMPLETED],
    };

    if (!validTransitions[ride.status]?.includes(status)) {
      throw new ApiError(400, `Cannot change status from ${ride.status} to ${status}`);
    }

    ride.status = status;

    // Update timestamps
    if (status === RideStatus.PICKED_UP) {
      ride.startedAt = new Date();
    } else if (status === RideStatus.COMPLETED) {
      ride.completedAt = new Date();
      ride.paymentStatus = 'completed';

      // Update driver stats
      const driver = await Driver.findOne({ userId: ride.driverId });
      if (driver) {
        driver.totalRides += 1;
        driver.totalEarnings += ride.fare || 0;
        driver.availability = DriverAvailability.ONLINE; // Back to online
        await driver.save();
      }
    }

    await ride.save();

    return ride;
  }

  async cancelRide(rideId: string, userId: string, cancelReason?: string) {
    const ride = await Ride.findById(rideId);

    if (!ride) {
      throw new ApiError(404, 'Ride not found');
    }

    // Check if ride can be cancelled
    if (ride.status === RideStatus.COMPLETED) {
      throw new ApiError(400, 'Completed rides cannot be cancelled');
    }

    if (ride.status === RideStatus.CANCELLED) {
      throw new ApiError(400, 'Ride is already cancelled');
    }

    // Check permissions
    if (ride.riderId !== userId && ride.driverId !== userId) {
      throw new ApiError(403, 'You are not authorized to cancel this ride');
    }

    // Update ride
    ride.status = RideStatus.CANCELLED;
    ride.cancelReason = cancelReason;
    ride.cancelledBy = userId;
    await ride.save();

    // If driver was assigned, make them available again
    if (ride.driverId) {
      const driver = await Driver.findOne({ userId: ride.driverId });
      if (driver && driver.availability === DriverAvailability.BUSY) {
        driver.availability = DriverAvailability.ONLINE;
        await driver.save();
      }
    }

    return ride;
  }
}