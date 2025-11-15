🚗 RideNow - Ride Booking API
Show Image
Show Image
Show Image
Show Image
Show Image
A comprehensive, secure, and scalable backend REST API for a ride-sharing platform (similar to Uber, Pathao) built with Express.js, TypeScript, MongoDB, and Passport.js.
📋 Table of Contents

Features
Tech Stack
System Architecture
Prerequisites
Installation
Environment Variables
Database Setup
Running the Application
API Documentation
Authentication & Authorization
Testing
Project Structure
Database Schema
Error Handling
Security
Contributing
License
Support


✨ Features
🔐 Authentication & Security

JWT-based authentication with Passport.js
Secure password hashing using bcrypt
Refresh token mechanism for extended sessions
Role-based access control (RBAC)
Protected routes with middleware authentication

👥 User Management

Multi-role support: Rider (USER), Driver, Admin
User registration and login
Profile management
Account blocking/unblocking (Admin)
User search and filtering

🚗 Ride Management

Complete ride lifecycle management
Real-time ride status updates
Ride request and acceptance flow
Automatic fare calculation based on distance
Ride history with filters and pagination
Cancellation handling with reasons
Support for multiple payment methods

🚕 Driver Features

Driver availability management (Online/Offline/Busy)
Ride acceptance/rejection system
Earnings tracking and history
Driver approval system
Vehicle information management
Rating system

👨‍💼 Admin Dashboard

Complete system overview
User management (view, block, delete)
Driver approval and suspension
Ride monitoring and management
Analytics and reporting capabilities

🎯 Additional Features

Input validation using express-validator
Comprehensive error handling
API response standardization
Request logging with Morgan
CORS configuration
Database seeding for development
Pagination support on list endpoints
Search functionality
Status-based filtering


🛠 Tech Stack
Core Technologies

Runtime: Node.js (v16+)
Language: TypeScript (v5.3+)
Framework: Express.js (v4.18)
Database: MongoDB (v5+)
ODM: Mongoose (v8.0)

Authentication & Security

Passport.js - Authentication middleware
passport-jwt - JWT authentication strategy
bcryptjs - Password hashing
jsonwebtoken - JWT token generation/verification

Development Tools

ts-node-dev - TypeScript execution and hot-reload
Morgan - HTTP request logger
dotenv - Environment variable management
express-validator - Request validation


🏗 System Architecture
┌─────────────────────────────────────────────────────┐
│                  Client Application                  │
│            (React, Mobile App, etc.)                 │
└──────────────────┬──────────────────────────────────┘
                   │ HTTP/HTTPS
                   │ REST API
┌──────────────────▼──────────────────────────────────┐
│                 Express.js Server                    │
│  ┌──────────────────────────────────────────────┐   │
│  │         Middleware Layer                     │   │
│  │  • CORS                                      │   │
│  │  • Authentication (Passport.js + JWT)        │   │
│  │  • Authorization (Role Check)                │   │
│  │  • Validation (express-validator)            │   │
│  │  • Error Handler                             │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────┐   │
│  │         Route Layer                          │   │
│  │  • Auth Routes                               │   │
│  │  • User Routes                               │   │
│  │  • Driver Routes                             │   │
│  │  • Ride Routes                               │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────┐   │
│  │         Controller Layer                     │   │
│  │  • Request handling                          │   │
│  │  • Response formatting                       │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────┐   │
│  │         Service Layer                        │   │
│  │  • Business logic                            │   │
│  │  • Data processing                           │   │
│  └──────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────┐   │
│  │         Model Layer                          │   │
│  │  • Data schemas                              │   │
│  │  • Database interactions                     │   │
│  └──────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────┘
                   │ Mongoose ODM
┌──────────────────▼──────────────────────────────────┐
│              MongoDB Database                        │
│  • Users Collection                                  │
│  • Drivers Collection                                │
│  • Rides Collection                                  │
└─────────────────────────────────────────────────────┘

📦 Prerequisites
Before you begin, ensure you have the following installed:

Node.js (v16.0.0 or higher)
npm (v7.0.0 or higher)
MongoDB (v5.0.0 or higher)
Git (for version control)

Check Versions
bashnode --version
npm --version
mongod --version
git --version

🚀 Installation
1. Clone the Repository
bashgit clone https://github.com/yourusername/ridenow-api.git
cd ridenow-api
2. Install Dependencies
bashnpm install
This will install all required packages including:

Express.js and middleware
TypeScript and type definitions
MongoDB and Mongoose
Authentication libraries
Validation and utility packages

3. Create Environment File
bashcp .env.example .env
Then edit .env with your configuration (see Environment Variables section).

🔧 Environment Variables
Create a .env file in the root directory with the following variables:
env# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/ridenow

# Option 2: MongoDB Atlas (Cloud)
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ridenow?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your-refresh-token-secret-change-this
REFRESH_TOKEN_EXPIRES_IN=30d

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Default Admin Credentials
ADMIN_EMAIL=admin@ridenow.com
ADMIN_PASSWORD=Admin@123456
Environment Variables Explanation
VariableDescriptionDefaultRequiredPORTServer port number5000YesNODE_ENVEnvironment modedevelopmentYesMONGODB_URIMongoDB connection string-YesJWT_SECRETSecret key for JWT signing-YesJWT_EXPIRES_INJWT token expiration7dYesREFRESH_TOKEN_SECRETSecret for refresh tokens-YesREFRESH_TOKEN_EXPIRES_INRefresh token expiration30dYesFRONTEND_URLFrontend application URL-YesADMIN_EMAILDefault admin email-YesADMIN_PASSWORDDefault admin password-Yes
⚠️ Security Note: Never commit .env file to version control. Always use strong, unique secrets in production.

💾 Database Setup
Option 1: Local MongoDB
Install MongoDB
macOS:
bashbrew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
Ubuntu/Debian:
bashwget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
Windows:

Download from MongoDB Download Center
Run the installer
Choose "Complete" installation
Install as a Windows Service

Verify Installation
bashmongosh
# Or
mongo
Option 2: MongoDB Atlas (Cloud)

Go to MongoDB Atlas
Create a free account
Create a new cluster (Free tier available)
Set up database access (create a user)
Configure network access (allow IP: 0.0.0.0/0 for development)
Get connection string and update .env


🎯 Running the Application
Development Mode
Start the server with hot-reload enabled:
bashnpm run dev
```

**Output:**
```
✅ MongoDB Connected Successfully

╔═══════════════════════════════════════╗
║                                       ║
║   🚗 RideNow API Server Started 🚗   ║
║                                       ║
║   Environment: development            ║
║   Port: 5000                          ║
║   URL: http://localhost:5000          ║
║                                       ║
╚═══════════════════════════════════════╝
Production Build
bash# Build TypeScript to JavaScript
npm run build

# Start production server
npm start
Database Seeding
Populate the database with sample data:
bashnpm run seed
```

**This creates:**
- 1 Admin user
- 3 Rider users
- 3 Driver users with vehicles
- 6 Sample rides (various statuses)

**Default Credentials:**

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ridenow.com | Admin@123456 |
| Rider | john@example.com | password123 |
| Driver | ahmed@example.com | password123 |

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
Response Format
All API responses follow this structure:
Success Response:
json{
  "statusCode": 200,
  "data": { ... },
  "message": "Success message"
}
Error Response:
json{
  "success": false,
  "message": "Error message",
  "errors": ["Detailed error messages"],
  "stack": "Stack trace (development only)"
}
```

---

## 🔐 Authentication & Authorization

### Authentication Flow
```
1. User registers/logs in → Server generates JWT token
2. Client stores token (localStorage/cookies)
3. Client sends token in Authorization header
4. Server validates token using Passport.js
5. Request processed if valid, rejected if invalid
Making Authenticated Requests
httpGET /api/auth/me
Authorization: Bearer <your_jwt_token>
Token Expiration

Access Token: 7 days (configurable)
Refresh Token: 30 days (configurable)

Use the refresh token endpoint to get a new access token without re-login.

🔑 API Endpoints
Authentication Endpoints
Register User
httpPOST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+8801711111111",
  "role": "USER"
}
Driver Registration:
json{
  "name": "Ahmed Khan",
  "email": "ahmed@example.com",
  "password": "password123",
  "phone": "+8801711111111",
  "role": "DRIVER",
  "vehicleDetails": {
    "model": "Toyota Corolla",
    "color": "Silver",
    "licensePlate": "DHA-GA-1234",
    "year": 2020
  },
  "licenseNumber": "DL123456"
}
Response (201 Created):
json{
  "statusCode": 201,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER",
      "phone": "+8801711111111",
      "isBlocked": false,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    "message": "Registration successful"
  },
  "message": "Registration successful"
}

Login
httpPOST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}

Refresh Token
httpPOST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your_refresh_token"
}
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "token": "new_access_token"
  },
  "message": "Token refreshed successfully"
}

Get Current User
httpGET /api/auth/me
Authorization: Bearer <token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER",
    "phone": "+8801711111111",
    "isBlocked": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  "message": "User retrieved successfully"
}

Logout
httpPOST /api/auth/logout
Authorization: Bearer <token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": null,
  "message": "Logout successful"
}

Ride Endpoints
Request a Ride (Rider Only)
httpPOST /api/rides
Authorization: Bearer <token>
Content-Type: application/json

{
  "pickupLocation": "Gulshan Circle 1, Dhaka",
  "dropoffLocation": "Banani 11, Dhaka",
  "paymentMethod": "cash",
  "pickupCoordinates": {
    "latitude": 23.7808,
    "longitude": 90.4128
  },
  "dropoffCoordinates": {
    "latitude": 23.7937,
    "longitude": 90.4066
  }
}
Response (201 Created):
json{
  "statusCode": 201,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "riderId": "507f1f77bcf86cd799439011",
    "pickupLocation": "Gulshan Circle 1, Dhaka",
    "dropoffLocation": "Banani 11, Dhaka",
    "status": "REQUESTED",
    "fare": 250,
    "distance": 5.2,
    "duration": 20,
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "createdAt": "2024-01-15T10:35:00.000Z"
  },
  "message": "Ride requested successfully"
}

Get Available Rides (Driver Only)
httpGET /api/rides/available
Authorization: Bearer <driver_token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "riderId": "507f1f77bcf86cd799439011",
      "pickupLocation": "Gulshan Circle 1, Dhaka",
      "dropoffLocation": "Banani 11, Dhaka",
      "status": "REQUESTED",
      "fare": 250,
      "distance": 5.2,
      "user": {
        "name": "John Doe",
        "phone": "+8801711111111"
      },
      "createdAt": "2024-01-15T10:35:00.000Z"
    }
  ],
  "message": "Available rides retrieved successfully"
}

Accept Ride (Driver Only)
httpPATCH /api/rides/507f1f77bcf86cd799439012/accept
Authorization: Bearer <driver_token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "ACCEPTED",
    "driverId": "507f1f77bcf86cd799439013",
    "acceptedAt": "2024-01-15T10:40:00.000Z"
  },
  "message": "Ride accepted successfully"
}

Update Ride Status (Driver Only)
httpPATCH /api/rides/507f1f77bcf86cd799439012/status
Authorization: Bearer <driver_token>
Content-Type: application/json

{
  "status": "PICKED_UP"
}
Valid Status Transitions:

ACCEPTED → PICKED_UP or CANCELLED
PICKED_UP → IN_TRANSIT or CANCELLED
IN_TRANSIT → COMPLETED

Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "PICKED_UP",
    "startedAt": "2024-01-15T10:45:00.000Z"
  },
  "message": "Ride status updated successfully"
}

Cancel Ride (Rider/Driver)
httpPATCH /api/rides/507f1f77bcf86cd799439012/cancel
Authorization: Bearer <token>
Content-Type: application/json

{
  "cancelReason": "Driver not available"
}
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "CANCELLED",
    "cancelReason": "Driver not available",
    "cancelledBy": "507f1f77bcf86cd799439013"
  },
  "message": "Ride cancelled successfully"
}

Get User Rides (Rider Only)
httpGET /api/rides/user/me?status=all&page=1&limit=10
Authorization: Bearer <token>
Query Parameters:

status: all, REQUESTED, ACCEPTED, COMPLETED, CANCELLED (optional)
page: Page number (default: 1)
limit: Items per page (default: 10)

Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "data": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "pickupLocation": "Gulshan Circle 1, Dhaka",
        "dropoffLocation": "Banani 11, Dhaka",
        "status": "COMPLETED",
        "fare": 250,
        "driver": {
          "name": "Ahmed Khan",
          "phone": "+8801744444444"
        },
        "createdAt": "2024-01-15T10:35:00.000Z",
        "completedAt": "2024-01-15T11:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  },
  "message": "Rides retrieved successfully"
}

Get Driver Rides (Driver Only)
httpGET /api/rides/driver/me?status=all&page=1&limit=10
Authorization: Bearer <driver_token>

Get Ride by ID
httpGET /api/rides/507f1f77bcf86cd799439012
Authorization: Bearer <token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "riderId": "507f1f77bcf86cd799439011",
    "driverId": "507f1f77bcf86cd799439013",
    "pickupLocation": "Gulshan Circle 1, Dhaka",
    "dropoffLocation": "Banani 11, Dhaka",
    "status": "COMPLETED",
    "fare": 250,
    "distance": 5.2,
    "duration": 20,
    "paymentMethod": "cash",
    "paymentStatus": "completed",
    "user": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+8801711111111"
    },
    "driver": {
      "name": "Ahmed Khan",
      "email": "ahmed@example.com",
      "phone": "+8801744444444"
    },
    "createdAt": "2024-01-15T10:35:00.000Z",
    "acceptedAt": "2024-01-15T10:40:00.000Z",
    "startedAt": "2024-01-15T10:45:00.000Z",
    "completedAt": "2024-01-15T11:00:00.000Z"
  },
  "message": "Ride retrieved successfully"
}

Driver Endpoints
Update Driver Availability
httpPATCH /api/drivers/availability
Authorization: Bearer <driver_token>
Content-Type: application/json

{
  "availability": "online"
}
Valid Values: online, offline, busy
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439013",
    "availability": "online",
    "rating": 4.5,
    "totalRides": 150,
    "totalEarnings": 45000
  },
  "message": "Availability updated successfully"
}

Get Driver Earnings
httpGET /api/drivers/earnings?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <driver_token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "driver": {
      "totalEarnings": 45000,
      "totalRides": 150,
      "rating": 4.5
    },
    "periodEarnings": {
      "total": 12500,
      "rides": 42
    },
    "rides": [...]
  },
  "message": "Earnings retrieved successfully"
}

Get My Driver Profile
httpGET /api/drivers/me
Authorization: Bearer <driver_token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439013",
    "availability": "online",
    "rating": 4.5,
    "totalRides": 150,
    "totalEarnings": 45000,
    "vehicleDetails": {
      "model": "Toyota Corolla",
      "color": "Silver",
      "licensePlate": "DHA-GA-1234",
      "year": 2020
    },
    "licenseNumber": "DL123456",
    "isApproved": true,
    "user": {
      "name": "Ahmed Khan",
      "email": "ahmed@example.com",
      "phone": "+8801744444444"
    }
  },
  "message": "Driver profile retrieved successfully"
}

Update Driver Profile
httpPUT /api/drivers/profile
Authorization: Bearer <driver_token>
Content-Type: application/json

{
  "vehicleDetails": {
    "model": "Honda Civic",
    "color": "Black",
    "licensePlate": "DHA-TA-5678",
    "year": 2021
  },
  "licenseNumber": "DL654321"
}

User Endpoints
Get All Users (Admin Only)
httpGET /api/users?role=all&search=john&page=1&limit=10
Authorization: Bearer <admin_token>
Query Parameters:

role: Filter by role (all, USER, DRIVER, ADMIN)
search: Search by name or email
page: Page number
limit: Items per page

Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "data": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "USER",
        "phone": "+8801711111111",
        "isBlocked": false,
        "createdAt": "2024-01-15T10:30:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "pages": 5
    }
  },
  "message": "Users retrieved successfully"
}

Get User by ID (Admin Only)
httpGET /api/users/507f1f77bcf86cd799439011
Authorization: Bearer <admin_token>

Update Profile
httpPUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "+8801722222222",
  "avatar": "https://example.com/avatar.jpg"
}

Delete User (Admin Only)
httpDELETE /api/users/507f1f77bcf86cd799439011
Authorization: Bearer <admin_token>
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "message": "User deleted successfully"
  },
  "message": "User deleted successfully"
}

Block/Unblock User (Admin Only)
httpPATCH /api/users/507f1f77bcf86cd799439011/block
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "isBlocked": true
}
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "isBlocked": true
  },
  "message": "User blocked successfully"
}

Admin Endpoints
Get All Drivers (Admin Only)
httpGET /api/drivers?availability=all&page=1&limit=10
Authorization: Bearer <admin_token>
Query Parameters:

availability: Filter by availability (all, online, offline, busy)
search: Search by name or email
page: Page number
limit: Items per page


Get Driver by ID (Admin Only)
httpGET /api/drivers/507f1f77bcf86cd799439014
Authorization: Bearer <admin_token>

Approve/Suspend Driver (Admin Only)
httpPATCH /api/drivers/507f1f77bcf86cd799439014/approve
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "isApproved": true
}
Response (200 OK):
json{
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439013",
    "isApproved": true
  },
  "message": "Driver approved successfully"
}

Get All Rides (Admin Only)
httpGET /api/rides?status=all&search=guls
