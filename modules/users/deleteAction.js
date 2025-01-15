import User from '../../models/User.js';

const deleteAction = async (req, res, next) => {
  const { userName } = req.params;
  const user = await User.findOneByUserName(userName);
  if (!user) {
    return next();
  }
  if (!req.user.isAdmin() && !req.user.isSameAs(user)) {
    return res.status(403).send('Unauthorized');
  }
  await user.deleteOne();
  if (req.user.isSameAs(user)) {
    return res.redirect('/logout');
  }
  req.flash('success', `Der User "${user.userName}" wurde gelöscht.`);
  return res.redirect('/users');
};

export default deleteAction;
