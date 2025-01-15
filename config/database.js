import mongoose from 'mongoose';
import logger from '../lib/logger.js';
import delay from '../lib/delay.js';

const dbURI = process.env.DB_URI || 'mongodb://localhost';

mongoose.connection.on('connecting', async () => {
  await delay(5_000);
  const connectionState = mongoose.connection.readyState;
  if (connectionState === mongoose.STATES.connecting) {
    logger.log(
      'warn',
      `⌛ 💾 Database connection to ${dbURI} is still being established after 5 seconds.`,
    );
  }
});

mongoose.connection.on('connected', () => {
  logger.log(`👍 💾 Database connection to ${dbURI} has been established.`);
});

mongoose.connection.on('disconnected', () => {
  logger.log('warn', '🚫 💾 Database connection has been closed.');
});

mongoose.connection.on('reconnected', () => {
  logger.log(`👍 💾 Database connection to ${dbURI} has been restored.`);
});

mongoose.connection.on('error', (err) => {
  logger.log('error', `💣 💾 Database connection error: ${err}`);
});

export default async (_app) => {
  try {
    await mongoose.connect(dbURI, {
      heartbeatFrequencyMS: 30_000,
      serverSelectionTimeoutMS: 30_000,
      socketTimeoutMS: 0,
    });
  } catch (_err) {
    // ignore
  }
};
