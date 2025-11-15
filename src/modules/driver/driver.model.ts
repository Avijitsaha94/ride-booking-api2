import mongoose, { Schema } from 'mongoose';
import { IDriver, DriverAvailability } from '../../types';

const driverSchema = new Schema<IDriver>(
  {
    userId: {
      type: String,
      required: true,
      ref: 'User',
      unique: true,
    },
    availability: {
      type: String,
      enum: Object.values(DriverAvailability),
      default: DriverAvailability.OFFLINE,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalRides: {
      type: Number,
      default: 0,
    },
    totalEarnings: {
      type: Number,
      default: 0,
    },
    vehicleDetails: {
      model: {
        type: String,
        required: [true, 'Vehicle model is required'],
      },
      color: {
        type: String,
        required: [true, 'Vehicle color is required'],
      },
      licensePlate: {
        type: String,
        required: [true, 'License plate is required'],
        unique: true,
      },
      year: {
        type: Number,
      },
    },
    licenseNumber: {
      type: String,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Driver = mongoose.model<IDriver>('Driver', driverSchema);

export default Driver;