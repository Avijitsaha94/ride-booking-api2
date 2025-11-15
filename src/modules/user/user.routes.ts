import { Router, RequestHandler } from 'express';
import { UserController } from './user.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorizeRoles } from '../../middlewares/roleCheck.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { updateProfileValidation, blockUserValidation } from './user.validation';
import { UserRole } from '../../types';

const router = Router();
const userController = new UserController();

// Protected routes - All users
router.put('/profile', authenticate, updateProfileValidation, validate, userController.updateProfile as RequestHandler);

// Admin only routes
router.get('/', authenticate, authorizeRoles(UserRole.ADMIN), userController.getAllUsers as RequestHandler);
router.get('/:id', authenticate, authorizeRoles(UserRole.ADMIN), userController.getUserById as RequestHandler);
router.delete('/:id', authenticate, authorizeRoles(UserRole.ADMIN), userController.deleteUser as RequestHandler);
router.patch('/:id/block', authenticate, authorizeRoles(UserRole.ADMIN), blockUserValidation, validate, userController.blockUser as RequestHandler);

export default router;