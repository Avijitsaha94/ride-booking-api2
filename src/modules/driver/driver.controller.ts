import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../types';
import { DriverService } from './driver.service';
import { ApiResponse } from '../../utils/ApiResponse';
import { catchAsync } from '../../utils/catchAsync';

const driverService = new DriverService();

export class DriverController {
  getAllDrivers = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await driverService.getAllDrivers(req.query);

    res.status(200).json(
      new ApiResponse(200, result, 'Drivers retrieved successfully')
    );
  });

  getDriverById = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await driverService.getDriverById(req.params.id);

    res.status(200).json(
      new ApiResponse(200, result, 'Driver retrieved successfully')
    );
  });

  getMyDriverProfile = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const result = await driverService.getDriverByUserId(userId);

    res.status(200).json(
      new ApiResponse(200, result, 'Driver profile retrieved successfully')
    );
  });

  updateDriverProfile = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const result = await driverService.updateDriverProfile(userId, req.body);

    res.status(200).json(
      new ApiResponse(200, result, 'Driver profile updated successfully')
    );
  });

  updateAvailability = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { availability } = req.body;
    const result = await driverService.updateAvailability(userId, availability);

    res.status(200).json(
      new ApiResponse(200, result, 'Availability updated successfully')
    );
  });

  approveDriver = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { isApproved } = req.body;
    const result = await driverService.approveDriver(id, isApproved);

    res.status(200).json(
      new ApiResponse(200, result, `Driver ${isApproved ? 'approved' : 'suspended'} successfully`)
    );
  });

  getDriverEarnings = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const result = await driverService.getDriverEarnings(userId, req.query);

    res.status(200).json(
      new ApiResponse(200, result, 'Earnings retrieved successfully')
    );
  });
}