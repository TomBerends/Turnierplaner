import mongoose from 'mongoose';
import logger from '../lib/logger.js';

export default async (_app) => {
  // To be called when process is restarted or terminated
  const gracefulShutdown = async (_cause, callback) => {
    await mongoose.disconnect();
    logger.log('warn', '🚫 📡 Server is shutting down.');
    callback();
  };

  // Called before nodemon restarts
  process.once('SIGUSR2', () => {
    gracefulShutdown('nodemon restart', () => {
      process.kill(process.pid, 'SIGUSR2');
    });
  });

  // Called before app terminates
  process.on('SIGINT', () => {
    gracefulShutdown('app termination', () => {
      process.exit(0);
    });
  });
  process.on('SIGTERM', () => {
    gracefulShutdown('app termination', () => {
      process.exit(0);
    });
  });
};
