import { body } from 'express-validator';
import { UserRole } from '../../types';

export const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[0-9+\-\s()]+$/)
    .withMessage('Please provide a valid phone number'),

  body('role')
    .optional()
    .isIn(Object.values(UserRole))
    .withMessage('Invalid role'),

  // Driver-specific validations
  body('vehicleDetails.model')
    .if(body('role').equals(UserRole.DRIVER))
    .notEmpty()
    .withMessage('Vehicle model is required for drivers'),

  body('vehicleDetails.color')
    .if(body('role').equals(UserRole.DRIVER))
    .notEmpty()
    .withMessage('Vehicle color is required for drivers'),

  body('vehicleDetails.licensePlate')
    .if(body('role').equals(UserRole.DRIVER))
    .notEmpty()
    .withMessage('License plate is required for drivers'),
];

export const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

export const refreshTokenValidation = [
  body('refreshToken')
    .notEmpty()
    .withMessage('Refresh token is required'),
];