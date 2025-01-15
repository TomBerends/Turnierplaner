import passport from 'passport';
import { Strategy } from 'passport-local';
import User from '../models/User.js';

export default async (app) => {
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new Strategy(
      {
        usernameField: 'userName',
        passwordField: 'password',
      },
      async (userName, password, done) => {
        try {
          const user = await User.findOneByUserName(userName);
          if (!user || !user.isPasswordValid(password)) {
            return done(null, false, {
              message: 'Benutzername oder Passwort ist falsch.',
            });
          }
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      },
    ),
  );

  passport.serializeUser((user, done) => {
    done(null, user.userName);
  });

  passport.deserializeUser(async (userName, done) => {
    try {
      const user = await User.findOneByUserName(userName);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};
