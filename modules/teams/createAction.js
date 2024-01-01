const Team = require('../../models/Team');
const uploadImage = require('../../lib/uploadImage');

const createAction = async (req, res, next) => {
  const formData = req.body;
  const newTeam = new Team(formData);
  if (req.image) {
    newTeam.image = req.image;
  }
  newTeam.createdBy = req.user;
  try {
    await newTeam.save();
    req.flash('success', `Super, das Team "${newTeam.name}" wurde angelegt!`);
    return res.redirect('/teams');
  } catch (err) {
    return next(err);
  }
};

module.exports = [...uploadImage('image'), createAction];
