import mongoose from 'mongoose';
import { config } from '../config/env';
import User from '../modules/user/user.model';
import Driver from '../modules/driver/driver.model';
import Ride from '../modules/ride/ride.model';
import { UserRole, DriverAvailability, RideStatus, PaymentMethod } from '../types';

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(config.mongoUri);
    console.log('✅ Connected to database');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Driver.deleteMany({}),
      Ride.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing data');

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: config.admin.email,
      password: config.admin.password,
      phone: '+8801700000000',
      role: UserRole.ADMIN,
    });
    console.log('✅ Admin created');

    // Create Riders
    const riders = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '+8801711111111',
        role: UserRole.USER,
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        phone: '+8801722222222',
        role: UserRole.USER,
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: 'password123',
        phone: '+8801733333333',
        role: UserRole.USER,
      },
    ]);
    console.log('✅ Riders created');

    // Create Drivers
    const driverUsers = await User.create([
      {
        name: 'Ahmed Khan',
        email: 'ahmed@example.com',
        password: 'password123',
        phone: '+8801744444444',
        role: UserRole.DRIVER,
      },
      {
        name: 'Karim Rahman',
        email: 'karim@example.com',
        password: 'password123',
        phone: '+8801755555555',
        role: UserRole.DRIVER,
      },
      {
        name: 'Rahim Ali',
        email: 'rahim@example.com',
        password: 'password123',
        phone: '+8801766666666',
        role: UserRole.DRIVER,
      },
    ]);

    const drivers = await Driver.create([
      {
        userId: driverUsers[0]._id.toString(),
        availability: DriverAvailability.ONLINE,
        rating: 4.5,
        totalRides: 150,
        totalEarnings: 45000,
        vehicleDetails: {
          model: 'Toyota Corolla',
          color: 'Silver',
          licensePlate: 'DHA-GA-1234',
          year: 2020,
        },
        licenseNumber: 'DL123456',
        isApproved: true,
      },
      {
        userId: driverUsers[1]._id.toString(),
        availability: DriverAvailability.ONLINE,
        rating: 4.8,
        totalRides: 200,
        totalEarnings: 60000,
        vehicleDetails: {
          model: 'Honda Civic',
          color: 'Black',
          licensePlate: 'DHA-TA-5678',
          year: 2021,
        },
        licenseNumber: 'DL654321',
        isApproved: true,
      },
      {
        userId: driverUsers[2]._id.toString(),
        availability: DriverAvailability.OFFLINE,
        rating: 4.2,
        totalRides: 80,
        totalEarnings: 24000,
        vehicleDetails: {
          model: 'Suzuki Swift',
          color: 'Red',
          licensePlate: 'DHA-KA-9012',
          year: 2019,
        },
        licenseNumber: 'DL789012',
        isApproved: true,
      },
    ]);
    console.log('✅ Drivers created');

    // Create Sample Rides
    const rides = await Ride.create([
      // Completed rides
      {
        riderId: riders[0]._id.toString(),
        driverId: driverUsers[0]._id.toString(),
        pickupLocation: 'Gulshan Circle 1, Dhaka',
        dropoffLocation: 'Banani 11, Dhaka',
        status: RideStatus.COMPLETED,
        fare: 250,
        distance: 5.2,
        duration: 20,
        paymentMethod: PaymentMethod.CASH,
        paymentStatus: 'completed',
        acceptedAt: new Date(Date.now() - 3600000),
        startedAt: new Date(Date.now() - 3000000),
        completedAt: new Date(Date.now() - 1800000),
      },
      {
        riderId: riders[1]._id.toString(),
        driverId: driverUsers[1]._id.toString(),
        pickupLocation: 'Dhanmondi 27, Dhaka',
        dropoffLocation: 'Mohakhali DOHS, Dhaka',
        status: RideStatus.COMPLETED,
        fare: 180,
        distance: 3.8,
        duration: 15,
        paymentMethod: PaymentMethod.CARD,
        paymentStatus: 'completed',
        acceptedAt: new Date(Date.now() - 7200000),
        startedAt: new Date(Date.now() - 6600000),
        completedAt: new Date(Date.now() - 5400000),
      },
      // Active rides
      {
        riderId: riders[2]._id.toString(),
        driverId: driverUsers[0]._id.toString(),
        pickupLocation: 'Mirpur 10, Dhaka',
        dropoffLocation: 'Uttara Sector 7, Dhaka',
        status: RideStatus.IN_TRANSIT,
        fare: 320,
        distance: 8.5,
        duration: 30,
        paymentMethod: PaymentMethod.CASH,
        paymentStatus: 'pending',
        acceptedAt: new Date(Date.now() - 1200000),
        startedAt: new Date(Date.now() - 600000),
      },
      // Requested rides
      {
        riderId: riders[0]._id.toString(),
        pickupLocation: 'Bashundhara R/A, Dhaka',
        dropoffLocation: 'Tejgaon, Dhaka',
        status: RideStatus.REQUESTED,
        fare: 200,
        distance: 4.5,
        duration: 18,
        paymentMethod: PaymentMethod.WALLET,
        paymentStatus: 'pending',
      },
      {
        riderId: riders[1]._id.toString(),
        pickupLocation: 'Badda, Dhaka',
        dropoffLocation: 'Rampura, Dhaka',
        status: RideStatus.REQUESTED,
        fare: 150,
        distance: 3.2,
        duration: 12,
        paymentMethod: PaymentMethod.CASH,
        paymentStatus: 'pending',
      },
      // Cancelled ride
      {
        riderId: riders[2]._id.toString(),
        driverId: driverUsers[2]._id.toString(),
        pickupLocation: 'Farmgate, Dhaka',
        dropoffLocation: 'Mohammadpur, Dhaka',
        status: RideStatus.CANCELLED,
        fare: 140,
        distance: 2.8,
        paymentMethod: PaymentMethod.CASH,
        paymentStatus: 'pending',
        cancelReason: 'Driver not available',
        cancelledBy: driverUsers[2]._id.toString(),
      },
    ]);
    console.log('✅ Sample rides created');

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('📧 Login Credentials:\n');
    console.log('Admin:');
    console.log(`  Email: ${config.admin.email}`);
    console.log(`  Password: ${config.admin.password}\n`);
    console.log('Rider:');
    console.log('  Email: john@example.com');
    console.log('  Password: password123\n');
    console.log('Driver:');
    console.log('  Email: ahmed@example.com');
    console.log('  Password: password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();