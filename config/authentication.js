const passport = require('passport');
const { Strategy } = require('passport-local');
const User = require('../models/User');

module.exports = async (app) => {
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new Strategy(
      {
        usernameField: 'userName',
        passwordField: 'password',
      },
      async (username, password, done) => {
        try {
          const user = await User.findOne({ userName: username });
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
      const user = await User.findOne({ userName });
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};
