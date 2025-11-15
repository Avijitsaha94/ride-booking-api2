import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../types';
import { UserService } from './user.service';
import { ApiResponse } from '../../utils/ApiResponse';
import { catchAsync } from '../../utils/catchAsync';

const userService = new UserService();

export class UserController {
  getAllUsers = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await userService.getAllUsers(req.query);

    res.status(200).json(
      new ApiResponse(200, result, 'Users retrieved successfully')
    );
  });

  getUserById = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await userService.getUserById(req.params.id);

    res.status(200).json(
      new ApiResponse(200, result, 'User retrieved successfully')
    );
  });

  updateProfile = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const result = await userService.updateProfile(userId, req.body);

    res.status(200).json(
      new ApiResponse(200, result, 'Profile updated successfully')
    );
  });

  deleteUser = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await userService.deleteUser(req.params.id);

    res.status(200).json(
      new ApiResponse(200, result, 'User deleted successfully')
    );
  });

  blockUser = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { isBlocked } = req.body;
    const result = await userService.blockUser(id, isBlocked);

    res.status(200).json(
      new ApiResponse(200, result, `User ${isBlocked ? 'blocked' : 'unblocked'} successfully`)
    );
  });
}