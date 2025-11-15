import User from '../user/user.model';
import Driver from '../driver/driver.model';
import { ApiError } from '../../utils/ApiError';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt.utils';
import { UserRole } from '../../types';

export class AuthService {
  async register(userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
    role: UserRole;
    vehicleDetails?: any;
    licenseNumber?: string;
  }) {
    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new ApiError(400, 'Email already registered');
    }

    // Create user
    const user = await User.create({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      role: userData.role,
    });

    // If driver, create driver profile
    if (userData.role === UserRole.DRIVER && userData.vehicleDetails) {
      await Driver.create({
        userId: user._id.toString(),
        vehicleDetails: userData.vehicleDetails,
        licenseNumber: userData.licenseNumber,
      });
    }

    // Remove password before sending response
    const { password, ...userObject } = user.toObject();

    return {
      user: userObject,
      message: 'Registration successful',
    };
  }

  async login(email: string, password: string) {
    // Find user with password
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Check if user is blocked
    if (user.isBlocked) {
      throw new ApiError(403, 'Your account has been blocked. Please contact support.');
    }

    // Validate password
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const payload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const { password: _, ...userObject } = user.toObject();

    return {
      user: userObject,
      token: accessToken,
      refreshToken,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = verifyRefreshToken(refreshToken);

      const user = await User.findById(decoded.id);
      if (!user) {
        throw new ApiError(401, 'Invalid refresh token');
      }

      if (user.isBlocked) {
        throw new ApiError(403, 'Your account has been blocked');
      }

      const payload = {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      };

      const newAccessToken = generateAccessToken(payload);

      return {
        token: newAccessToken,
      };
    } catch (error) {
      throw new ApiError(401, 'Invalid or expired refresh token');
    }
  }

  async getMe(userId: string) {
    const user = await User.findById(userId);

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    if (user.role === UserRole.DRIVER) {
      const driver = await Driver.findOne({ userId: user._id.toString() });
      return {
        ...user.toObject(),
        driverProfile: driver,
      };
    }

    return user.toObject();
  }
}
