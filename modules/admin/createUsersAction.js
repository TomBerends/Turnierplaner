import User from '../../models/User.js';
import Logger from '../../lib/logger.js';
import isDev from '../../lib/is-dev.js';

const createUser = async (userData) => {
  const { firstName, lastName, userName, email } = userData;
  const roles = [].concat(userData.roles);
  const user = new User({ firstName, lastName, userName, email, roles });
  user.setPassword(userData.password);
  try {
    await user.save();
    if (isDev) {
      Logger.log('info', `User: ${user.userName} - PW: ${userData.password}`);
    }
  } catch (err) {
    Logger.log(
      'warn',
      `Fehler beim Anlegen von User ${user.userName}: ${err.message}`,
    );
  }
  return user;
};

const createUsersAction = async (req, res, next) => {
  if (!req.body.users || !req.body.users.length) {
    return next(new Error('Keine User übermittelt'));
  }
  const { users } = req.body;
  const createUsers = users.map((user) => createUser(user));
  await Promise.all(createUsers);
  req.flash('success', 'Users angelegt');
  return res.redirect('/admin');
};

export default createUsersAction;
