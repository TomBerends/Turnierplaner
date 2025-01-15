import Team from '../../models/Team.js';
import uploadImage from '../../lib/upload-image.js';

const createAction = async (req, res, _next) => {
  const formData = req.body;
  const newTeam = new Team(formData);
  if (req.image) {
    newTeam.image = req.image;
  }
  newTeam.createdBy = req.user;
  await newTeam.save();
  req.flash('success', `Super, das Team "${newTeam.name}" wurde angelegt!`);
  return res.redirect('/teams');
};

export default [...uploadImage('image'), createAction];
