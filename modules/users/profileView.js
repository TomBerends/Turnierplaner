import User from '../../models/User.js';

const profileView = async (req, res, _next) => {
  const { userName } = req.params;
  const user = await User.findOneByUserName(userName);
  if (!user) {
    return res.status(404).render('errors/errorView', {
      title: 'Fehler',
      message: `Es existiert kein Nutzer '${userName}'`,
    });
  }
  const title = user.isSameAs(req.user)
    ? 'Dein Profil'
    : `Profil von ${user.userName}`;
  const authorizedToEdit = user.isSameAs(req.user);
  return res.render('users/profileView', {
    title,
    user,
    showEditButton: authorizedToEdit,
  });
};

export default profileView;
