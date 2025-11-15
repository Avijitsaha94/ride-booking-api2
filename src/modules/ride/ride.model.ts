import mongoose, { Schema } from 'mongoose';
import { IRide, RideStatus, PaymentMethod } from '../../types';

const rideSchema = new Schema<IRide>(
  {
    riderId: {
      type: String,
      required: true,
      ref: 'User',
    },
    driverId: {
      type: String,
      ref: 'User',
      default: null,
    },
    pickupLocation: {
      type: String,
      required: [true, 'Pickup location is required'],
    },
    dropoffLocation: {
      type: String,
      required: [true, 'Dropoff location is required'],
    },
    pickupCoordinates: {
      latitude: Number,
      longitude: Number,
    },
    dropoffCoordinates: {
      latitude: Number,
      longitude: Number,
    },
    status: {
      type: String,
      enum: Object.values(RideStatus),
      default: RideStatus.REQUESTED,
    },
    fare: {
      type: Number,
      default: 0,
    },
    distance: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      default: 0,
    },
    paymentMethod: {
      type: String,
      enum: Object.values(PaymentMethod),
      default: PaymentMethod.CASH,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    cancelReason: {
      type: String,
      default: null,
    },
    cancelledBy: {
      type: String,
      default: null,
    },
    acceptedAt: {
      type: Date,
      default: null,
    },
    startedAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Ride = mongoose.model<IRide>('Ride', rideSchema);

export default Ride;