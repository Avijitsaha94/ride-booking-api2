import { Router } from 'express';
import { RideController } from './ride.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorizeRoles } from '../../middlewares/roleCheck.middleware';
import { validate } from '../../middlewares/validation.middleware';
import {
  createRideValidation,
  updateRideStatusValidation,
  cancelRideValidation,
} from './ride.validation';
import { UserRole } from '../../types';

const router = Router();
const rideController = new RideController();

// Rider routes
router.post('/', authenticate, authorizeRoles(UserRole.USER), createRideValidation, validate, rideController.createRide);
router.get('/user/me', authenticate, authorizeRoles(UserRole.USER), rideController.getUserRides);

// Driver routes
router.get('/driver/me', authenticate, authorizeRoles(UserRole.DRIVER), rideController.getDriverRides);
router.get('/available', authenticate, authorizeRoles(UserRole.DRIVER), rideController.getAvailableRides);
router.patch('/:id/accept', authenticate, authorizeRoles(UserRole.DRIVER), rideController.acceptRide);
router.patch('/:id/status', authenticate, authorizeRoles(UserRole.DRIVER), updateRideStatusValidation, validate, rideController.updateRideStatus);

// Shared routes (Rider & Driver)
router.get('/:id', authenticate, rideController.getRideById);
router.patch('/:id/cancel', authenticate, cancelRideValidation, validate, rideController.cancelRide);

// Admin routes
router.get('/', authenticate, authorizeRoles(UserRole.ADMIN), rideController.getAllRides);

export default router;