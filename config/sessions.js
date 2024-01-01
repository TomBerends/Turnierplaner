const cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');
const flashMessages = require('flash');

module.exports = async (app) => {
  app.use(cookieParser());
  const clientPromise = mongoose.connection.asPromise().then((connection) => {
    if (!connection) {
      throw Error(
        'Database connection is not available. Check and fix your configuration.',
      );
    }
    return connection.getClient();
  });
  app.use(
    session({
      name: 'sessionId',
      secret: process.env.SESSION_SECRET || 'tzM6pD2vCEd8aVV',
      resave: false,
      saveUninitialized: false,
      store: MongoStore.create({ clientPromise }),
    }),
  );
  app.use(flashMessages());
};
