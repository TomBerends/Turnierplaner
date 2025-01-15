import cookieParser from 'cookie-parser';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import mongoose from 'mongoose';
import flashMessages from 'flash';

export default async (app) => {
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
