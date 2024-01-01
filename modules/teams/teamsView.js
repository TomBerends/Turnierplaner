const User = require('../../models/User');
const Team = require('../../models/Team');

const teamsView = async (req, res, next) => {
  try {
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
  } catch (err) {
    return next(err);
  }
};

module.exports = teamsView;
