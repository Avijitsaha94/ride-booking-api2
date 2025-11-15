import { Response, NextFunction } from 'express';
import passport from 'passport';
import { AuthRequest } from '../types';
import { ApiError } from '../utils/ApiError';

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  passport.authenticate('jwt', { session: false }, (err: any, user: any) => {
    if (err) {
      return next(new ApiError(500, 'Authentication error'));
    }

    if (!user) {
      return next(new ApiError(401, 'Unauthorized - Invalid or expired token'));
    }

    req.user = user;
    next();
  })(req, res, next);
};