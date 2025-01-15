import User from '../../models/User.js';

const usersView = async (req, res, _next) => {
  const { search: searchTerm } = req.query;
  const searchCriteria = searchTerm
    ? {
        $or: [
          { userName: { $regex: searchTerm, $options: 'i' } },
          { firstName: { $regex: searchTerm, $options: 'i' } },
          { lastName: { $regex: searchTerm, $options: 'i' } },
          { email: { $regex: searchTerm, $options: 'i' } },
        ],
      }
    : {};
  const users = await User.find(searchCriteria)
    .sort({ userName: 1 }) // sort by userName ascending
    .collation({ locale: 'en', strength: 2 }); // case-insensitive
  return res.render('users/usersView', {
    title: 'Alle User',
    users,
    searchTerm,
  });
};

export default usersView;
