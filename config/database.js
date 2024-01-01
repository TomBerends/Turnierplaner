const mongoose = require('mongoose');
const Logger = require('../lib/Logger');

const dbURI = process.env.DB_URI || 'mongodb://localhost';

mongoose.connection.on('connected', () => {
  Logger.log(`👍 💾 Database connection to ${dbURI} is established.`);
});

mongoose.connection.on('disconnected', () => {
  Logger.log('warn', '🚫 💾 Database connection is closed.');
});

mongoose.connection.on('error', (err) => {
  Logger.log('error', `💣 💾 Database connection error: ${err}`);
});

module.exports = async (_app) => {
  try {
    await mongoose.connect(dbURI, {
      heartbeatFrequencyMS: 30000,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 0,
    });
  } catch (_err) {
    // ignore
  }
};
