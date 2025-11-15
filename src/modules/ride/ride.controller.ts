import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../types';
import { RideService } from './ride.service';
import { ApiResponse } from '../../utils/ApiResponse';
import { catchAsync } from '../../utils/catchAsync';

const rideService = new RideService();

export class RideController {
  createRide = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const riderId = req.user!.id;
    const result = await rideService.createRide(riderId, req.body);

    res.status(201).json(
      new ApiResponse(201, result, 'Ride requested successfully')
    );
  });

  getRideById = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await rideService.getRideById(req.params.id);

    res.status(200).json(
      new ApiResponse(200, result, 'Ride retrieved successfully')
    );
  });

  getUserRides = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const result = await rideService.getUserRides(userId, req.query);

    res.status(200).json(
      new ApiResponse(200, result, 'Rides retrieved successfully')
    );
  });

  getDriverRides = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const driverId = req.user!.id;
    const result = await rideService.getDriverRides(driverId, req.query);

    res.status(200).json(
      new ApiResponse(200, result, 'Rides retrieved successfully')
    );
  });

  getAllRides = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await rideService.getAllRides(req.query);

    res.status(200).json(
      new ApiResponse(200, result, 'All rides retrieved successfully')
    );
  });

  getAvailableRides = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const driverId = req.user!.id;
    const result = await rideService.getAvailableRides(driverId);

    res.status(200).json(
      new ApiResponse(200, result, 'Available rides retrieved successfully')
    );
  });

  acceptRide = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const driverId = req.user!.id;
    const result = await rideService.acceptRide(req.params.id, driverId);

    res.status(200).json(
      new ApiResponse(200, result, 'Ride accepted successfully')
    );
  });

  updateRideStatus = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { status } = req.body;
    const result = await rideService.updateRideStatus(req.params.id, status, userId);

    res.status(200).json(
      new ApiResponse(200, result, 'Ride status updated successfully')
    );
  });

  cancelRide = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { cancelReason } = req.body;
    const result = await rideService.cancelRide(req.params.id, userId, cancelReason);

    res.status(200).json(
      new ApiResponse(200, result, 'Ride cancelled successfully')
    );
  });
}