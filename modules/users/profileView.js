const User = require('../../models/User');

const profileView = async (req, res, next) => {
  const { userName } = req.params;
  try {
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
  } catch (err) {
    return next(err);
  }
};

module.exports = profileView;
