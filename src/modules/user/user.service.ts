import User from './user.model';
import Driver from '../driver/driver.model';
import { ApiError } from '../../utils/ApiError';
import { UserRole } from '../../types';

export class UserService {
  async getAllUsers(query: any = {}) {
    const { role, search, page = 1, limit = 10 } = query;

    const filter: any = {};

    // Filter by role
    if (role && role !== 'all') {
      filter.role = role;
    }

    // Search by name or email
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find(filter)
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter),
    ]);

    return {
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getUserById(userId: string) {
    const user = await User.findById(userId).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // If driver, include driver profile
    if (user.role === UserRole.DRIVER) {
      const driver = await Driver.findOne({ userId: user._id.toString() });
      return {
        ...user.toObject(),
        driverProfile: driver,
      };
    }

    return user;
  }

  async updateProfile(userId: string, updateData: any) {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    return user;
  }

  async deleteUser(userId: string) {
    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // If driver, delete driver profile too
    if (user.role === UserRole.DRIVER) {
      await Driver.deleteOne({ userId: user._id.toString() });
    }

    return { message: 'User deleted successfully' };
  }

  async blockUser(userId: string, isBlocked: boolean) {
    const user = await User.findByIdAndUpdate(
      userId,
      { isBlocked },
      { new: true }
    ).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    return user;
  }
}