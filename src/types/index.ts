import { Request } from 'express';
import { Document } from 'mongoose';

// Enums
export enum UserRole {
  USER = 'USER',
  DRIVER = 'DRIVER',
  ADMIN = 'ADMIN',
}

export enum RideStatus {
  REQUESTED = 'REQUESTED',
  ACCEPTED = 'ACCEPTED',
  PICKED_UP = 'PICKED_UP',
  IN_TRANSIT = 'IN_TRANSIT',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum DriverAvailability {
  ONLINE = 'online',
  OFFLINE = 'offline',
  BUSY = 'busy',
}

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  WALLET = 'wallet',
}

// User Interface
export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Driver Interface
export interface IDriver extends Document {
  _id: string;
  userId: string;
  availability: DriverAvailability;
  rating: number;
  totalRides: number;
  totalEarnings: number;
  vehicleDetails: {
    model: string;
    color: string;
    licensePlate: string;
    year?: number;
  };
  licenseNumber?: string;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Ride Interface
export interface IRide extends Document {
  _id: string;
  riderId: string;
  driverId?: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupCoordinates?: {
    latitude: number;
    longitude: number;
  };
  dropoffCoordinates?: {
    latitude: number;
    longitude: number;
  };
  status: RideStatus;
  fare?: number;
  distance?: number;
  duration?: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'completed' | 'failed';
  cancelReason?: string;
  cancelledBy?: string;
  createdAt: Date;
  updatedAt: Date;
  acceptedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
}

// JWT User Payload
export interface JWTUser {
  id: string;
  email: string;
  role: UserRole;
}

// Extended Request with User
export interface AuthRequest extends Request {
  user?: JWTUser;
}

// Extend Express Request type globally
declare global {
  namespace Express {
    interface User extends JWTUser {}
  }
}