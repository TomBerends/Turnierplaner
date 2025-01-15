import User from '../../models/User.js';
import Team from '../../models/Team.js';

const teamsView = async (req, res, _next) => {
  const teams = await Team.find({}).populate('members').sort({ name: 1 });
  const teamMemberOptions = {};
  if (req.user.isAdmin()) {
    const users = await User.find({}).sort({ userName: 1 });
    teams.forEach((team) => {
      teamMemberOptions[team.id] = users
        .filter(
          (user) =>
            !team.members.some((member) => member.userName === user.userName),
        )
        .map((user) => ({
          value: user.userName,
          text: user.fullName,
        }));
    });
  }
  return res.render('teams/teamsView', {
    title: 'Alle Teams',
    teams,
    teamMemberOptions,
  });
};

export default teamsView;
