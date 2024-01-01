const User = require('../../models/User');

const editView = async (req, res, next) => {
  const { userName } = req.params;
  try {
    const user = await User.findOne({
      userName,
    });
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
  } catch (err) {
    return next(err);
  }
};

module.exports = editView;
