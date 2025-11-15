import { body, param } from 'express-validator';
import { RideStatus, PaymentMethod } from '../../types';

export const createRideValidation = [
  body('pickupLocation')
    .trim()
    .notEmpty()
    .withMessage('Pickup location is required'),

  body('dropoffLocation')
    .trim()
    .notEmpty()
    .withMessage('Dropoff location is required'),

  body('paymentMethod')
    .optional()
    .isIn(Object.values(PaymentMethod))
    .withMessage('Invalid payment method'),

  body('pickupCoordinates.latitude')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Invalid latitude'),

  body('pickupCoordinates.longitude')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Invalid longitude'),

  body('dropoffCoordinates.latitude')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('Invalid latitude'),

  body('dropoffCoordinates.longitude')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('Invalid longitude'),
];

export const updateRideStatusValidation = [
  param('id')
    .notEmpty()
    .withMessage('Ride ID is required')
    .isMongoId()
    .withMessage('Invalid ride ID'),

  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(Object.values(RideStatus))
    .withMessage('Invalid status'),
];

export const cancelRideValidation = [
  param('id')
    .notEmpty()
    .withMessage('Ride ID is required')
    .isMongoId()
    .withMessage('Invalid ride ID'),

  body('cancelReason')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Cancel reason must not exceed 500 characters'),
];