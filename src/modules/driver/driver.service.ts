import Driver from './driver.model';
import User from '../user/user.model';
import Ride from '../ride/ride.model';
import { ApiError } from '../../utils/ApiError';
import { DriverAvailability, RideStatus, UserRole } from '../../types';

export class DriverService {
  async getAllDrivers(query: any = {}) {
    const { availability, search, page = 1, limit = 10 } = query;

    const filter: any = {};

    if (availability && availability !== 'all') {
      filter.availability = availability;
    }

    const skip = (page - 1) * limit;

    let drivers = await Driver.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get user details for each driver
    const driversWithUserData = await Promise.all(
      drivers.map(async (driver) => {
        const user = await User.findById(driver.userId).select('-password');
        return {
          ...driver.toObject(),
          user,
        };
      })
    );

    // Apply search filter on user data
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      driversWithUserData.filter(
        (d) => d.user && (searchRegex.test(d.user.name) || searchRegex.test(d.user.email))
      );
    }

    const total = await Driver.countDocuments(filter);

    return {
      data: driversWithUserData,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getDriverById(driverId: string) {
    const driver = await Driver.findById(driverId);

    if (!driver) {
      throw new ApiError(404, 'Driver not found');
    }

    const user = await User.findById(driver.userId).select('-password');

    return {
      ...driver.toObject(),
      user,
    };
  }

  async getDriverByUserId(userId: string) {
    const driver = await Driver.findOne({ userId });

    if (!driver) {
      throw new ApiError(404, 'Driver profile not found');
    }

    const user = await User.findById(driver.userId).select('-password');

    return {
      ...driver.toObject(),
      user,
    };
  }

  async updateDriverProfile(userId: string, updateData: any) {
    const driver = await Driver.findOneAndUpdate(
      { userId },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!driver) {
      throw new ApiError(404, 'Driver profile not found');
    }

    return driver;
  }

  async updateAvailability(userId: string, availability: DriverAvailability) {
    const driver = await Driver.findOne({ userId });

    if (!driver) {
      throw new ApiError(404, 'Driver profile not found');
    }

    // Check if driver has active ride
    if (availability === DriverAvailability.OFFLINE) {
      const activeRide = await Ride.findOne({
        driverId: userId,
        status: { $in: [RideStatus.ACCEPTED, RideStatus.PICKED_UP, RideStatus.IN_TRANSIT] },
      });

      if (activeRide) {
        throw new ApiError(400, 'Cannot go offline while having an active ride');
      }
    }

    driver.availability = availability;
    await driver.save();

    return driver;
  }

  async approveDriver(driverId: string, isApproved: boolean) {
    const driver = await Driver.findByIdAndUpdate(
      driverId,
      { isApproved },
      { new: true }
    );

    if (!driver) {
      throw new ApiError(404, 'Driver not found');
    }

    return driver;
  }

  async getDriverEarnings(userId: string, query: any = {}) {
    const driver = await Driver.findOne({ userId });

    if (!driver) {
      throw new ApiError(404, 'Driver profile not found');
    }

    const { startDate, endDate } = query;
    const filter: any = {
      driverId: userId,
      status: RideStatus.COMPLETED,
    };

    if (startDate || endDate) {
      filter.completedAt = {};
      if (startDate) filter.completedAt.$gte = new Date(startDate);
      if (endDate) filter.completedAt.$lte = new Date(endDate);
    }

    const rides = await Ride.find(filter).sort({ completedAt: -1 });

    const totalEarnings = rides.reduce((sum, ride) => sum + (ride.fare || 0), 0);

    return {
      driver: {
        totalEarnings: driver.totalEarnings,
        totalRides: driver.totalRides,
        rating: driver.rating,
      },
      periodEarnings: {
        total: totalEarnings,
        rides: rides.length,
      },
      rides,
    };
  }
}