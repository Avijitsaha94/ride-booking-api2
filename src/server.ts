import app from './app';
import { config } from './config/env';
import { connectDatabase } from './config/database';

const PORT = config.port;

// Connect to database
connectDatabase();

// Start server
const server = app.listen(PORT, () => {
  console.log(`
  
  
  
  ║  
  ║   Environment: ${config.nodeEnv.padEnd(24)}║
  ║   Port: ${PORT.toString().padEnd(30)}║
  ║   URL: http://localhost:${PORT.toString().padEnd(18)}║
  ║                                       ║
  ╚═══════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('❌ UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('❌ UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('💤 Process terminated!');
  });
});