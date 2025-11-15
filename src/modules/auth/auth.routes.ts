import { Router, RequestHandler } from 'express';
import { AuthController } from './auth.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validation.middleware';
import { registerValidation, loginValidation, refreshTokenValidation } from './auth.validation';

const router = Router();
const authController = new AuthController();

// Public routes
router.post('/register', registerValidation, validate, authController.register as RequestHandler);
router.post('/login', loginValidation, validate, authController.login as RequestHandler);
router.post('/refresh', refreshTokenValidation, validate, authController.refreshToken as RequestHandler);

// Protected routes
router.get('/me', authenticate, authController.getMe as RequestHandler);
router.post('/logout', authenticate, authController.logout as RequestHandler);

export default router;