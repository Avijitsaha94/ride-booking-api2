import { body, param } from 'express-validator';
import { DriverAvailability } from '../../types';

export const updateAvailabilityValidation = [
  body('availability')
    .notEmpty()
    .withMessage('Availability status is required')
    .isIn(Object.values(DriverAvailability))
    .withMessage('Invalid availability status'),
];

export const approveDriverValidation = [
  param('id')
    .notEmpty()
    .withMessage('Driver ID is required')
    .isMongoId()
    .withMessage('Invalid driver ID'),
];

export const updateDriverProfileValidation = [
  body('vehicleDetails.model')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Vehicle model cannot be empty'),

  body('vehicleDetails.color')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Vehicle color cannot be empty'),

  body('vehicleDetails.licensePlate')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('License plate cannot be empty'),

  body('vehicleDetails.year')
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Invalid vehicle year'),

  body('licenseNumber')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('License number cannot be empty'),
];