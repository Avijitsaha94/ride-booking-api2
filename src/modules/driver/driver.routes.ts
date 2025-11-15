import { Router, RequestHandler } from 'express';
import { DriverController } from './driver.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorizeRoles } from '../../middlewares/roleCheck.middleware';
import { validate } from '../../middlewares/validation.middleware';
import {
  updateAvailabilityValidation,
  approveDriverValidation,
  updateDriverProfileValidation,
} from './driver.validation';
import { UserRole } from '../../types';

const router = Router();
const driverController = new DriverController();

// Driver routes
router.get('/me', authenticate, authorizeRoles(UserRole.DRIVER), driverController.getMyDriverProfile as RequestHandler);
router.put('/profile', authenticate, authorizeRoles(UserRole.DRIVER), updateDriverProfileValidation, validate, driverController.updateDriverProfile as RequestHandler);
router.patch('/availability', authenticate, authorizeRoles(UserRole.DRIVER), updateAvailabilityValidation, validate, driverController.updateAvailability as RequestHandler);
router.get('/earnings', authenticate, authorizeRoles(UserRole.DRIVER), driverController.getDriverEarnings as RequestHandler);

// Admin routes
router.get('/', authenticate, authorizeRoles(UserRole.ADMIN), driverController.getAllDrivers as RequestHandler);
router.get('/:id', authenticate, authorizeRoles(UserRole.ADMIN), driverController.getDriverById as RequestHandler);
router.patch('/:id/approve', authenticate, authorizeRoles(UserRole.ADMIN), approveDriverValidation, validate, driverController.approveDriver as RequestHandler);

export default router;