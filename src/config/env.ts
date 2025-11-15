import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ridenow',
  jwt: {
    secret: process.env.JWT_SECRET as string || 'your-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN as string || '7d',
    refreshSecret: process.env.REFRESH_TOKEN_SECRET as string || 'your-refresh-secret',
    refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN as string || '30d',
  },
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@ridenow.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123456',
  },
};