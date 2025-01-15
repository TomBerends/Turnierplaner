import User from '../../models/User.js';
import uploadImage from '../../lib/upload-image.js';

const updateAction = async (req, res, _next) => {
  const { userName } = req.params;
  if (!req.user || req.user.userName !== userName) {
    return res.status(401).render('errors/errorView', {
      title: 'Aktion verweigert',
      message: `Du bist nicht berechtigt, das Profil von ${userName} zu ändern.`,
    });
  }
  try {
    const user = await User.findOneByUserName(userName);
    if (!user) {
      return res.status(404).render('errors/errorView', {
        title: 'Fehler',
        message: `Es existiert kein Nutzer ${userName}`,
      });
    }
    const formData = req.body;
    user.email = formData.email;
    user.firstName = formData.firstName;
    user.lastName = formData.lastName;
    if (req.image) {
      user.image = req.image;
    }
    await user.save();
    req.flash('success', 'Vielen Dank. Dein Profil wurde aktualisiert.');
    return res.redirect(`/users/${userName}`);
  } catch (err) {
    req.flash('warning', err.message);
    return res.redirect(`/users/${userName}/edit`);
  }
};

export default [...uploadImage('image'), updateAction];
