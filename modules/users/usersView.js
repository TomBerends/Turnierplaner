const User = require('../../models/User');

const usersView = async (_req, res, next) => {
  try {
    const users = await User.find({}).sort({ userName: 1 });
    return res.render('users/usersView', {
      title: 'Alle User',
      users,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = usersView;
