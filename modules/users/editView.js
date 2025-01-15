import User from '../../models/User.js';

const editView = async (req, res, _next) => {
  const { userName } = req.params;
  const user = await User.findOneByUserName(userName);
  if (!user) {
    return res.status(404).render('errors/errorView', {
      title: 'Benutzer nicht gefunden',
      message: `Es existiert kein Nutzer "${userName}".`,
    });
  }
  if (!req.user || req.user.userName !== userName) {
    return res.status(401).render('errors/errorView', {
      title: 'Zugriff auf Benutzer verweigert',
      message: `Du bist nicht berechtigt, das Profil von "${userName}" zu ändern.`,
    });
  }
  return res.render('users/editView', {
    title: 'Dein Profil',
    user,
  });
};

export default editView;
