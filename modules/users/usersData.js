const User = require('../../models/User');

const usersData = async (_req, res, next) => {
  try {
    const users = await User.find({});
    const publicUserData = users.map((user) => ({
      userName: user.userName,
      avatar: user.avatar,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      profilePage: `/users/${user.userName}`,
    }));
    return res.json(publicUserData);
  } catch (err) {
    return next(err);
  }
};

module.exports = usersData;
