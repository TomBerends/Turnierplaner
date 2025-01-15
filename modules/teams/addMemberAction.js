import Team from '../../models/Team.js';
import User from '../../models/User.js';

const addMemberAction = async (req, res, _next) => {
  const { teamId: id } = req.params;
  const team = await Team.findOne({ id }).populate('members');
  const { user: userName } = req.body;
  const user = await User.findOneByUserName(userName);
  if (!team.members.some((member) => member.userName === user.userName)) {
    team.members.push(user);
  }
  await team.save();
  return res.redirect('/teams');
};

export default addMemberAction;
