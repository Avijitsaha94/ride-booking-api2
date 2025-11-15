import { Response, NextFunction } from 'express';
import { AuthRequest, UserRole } from '../types';
import { ApiError } from '../utils/ApiError';

export const authorizeRoles = (...roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(403, `Role ${req.user.role} is not allowed to access this resource`)
      );
    }

    next();
  };
};