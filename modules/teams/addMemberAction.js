const Team = require('../../models/Team');
const User = require('../../models/User');

const addMemberAction = async (req, res, next) => {
  const { teamId: id } = req.params;
  const team = await Team.findOne({ id }).populate('members');
  const { user: userName } = req.body;
  try {
    const user = await User.findOne({ userName });
    if (!team.members.some((member) => member.userName === user.userName)) {
      team.members.push(user);
    }
    await team.save();
    return res.redirect('/teams');
  } catch (err) {
    return next(err);
  }
};

module.exports = addMemberAction;
