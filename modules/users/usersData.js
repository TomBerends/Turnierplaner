import User from '../../models/User.js';

const usersData = async (_req, res, _next) => {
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
};

export default usersData;
