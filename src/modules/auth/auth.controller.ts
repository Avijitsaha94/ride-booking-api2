import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../types';
import { AuthService } from './auth.service';
import { ApiResponse } from '../../utils/ApiResponse';
import { catchAsync } from '../../utils/catchAsync';

const authService = new AuthService();

export class AuthController {
  register = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const result = await authService.register(req.body);

    res.status(201).json(
      new ApiResponse(201, result, 'Registration successful')
    );
  });

  login = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);

    res.status(200).json(
      new ApiResponse(200, result, 'Login successful')
    );
  });

  refreshToken = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { refreshToken } = req.body;
    const result = await authService.refreshToken(refreshToken);

    res.status(200).json(
      new ApiResponse(200, result, 'Token refreshed successfully')
    );
  });

  getMe = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const result = await authService.getMe(userId);

    res.status(200).json(
      new ApiResponse(200, result, 'User retrieved successfully')
    );
  });

  logout = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    // In JWT, logout is handled on client side by removing token
    // You can implement token blacklisting here if needed
    
    res.status(200).json(
      new ApiResponse(200, null, 'Logout successful')
    );
  });
}