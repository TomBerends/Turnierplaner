import { UserDocument } from '@/models/user';
import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { getParticipants } from '@/features/tournament/server/actions';

export async function getStats(user: UserDocument) {
	await dbConnection();

	const tournaments: TournamentDocument[] = await Tournament.find({
		admins: user,
	});

	return {
		numberOfTournaments: tournaments.length,
		tournaments: tournaments.map((tournament) => ({
			tournamentName: tournament.name,
			numberOfParticipants: tournament.participants.length,
		})),
		lkDistribution: await computeLkDistribution(tournaments),
	};
}

async function computeLkDistribution(tournaments: TournamentDocument[]) {
	const participants = (
		await Promise.all(
			tournaments.map(async (tournament) => {
				return getParticipants(tournament._id.toString());
			}),
		)
	).flat();

	const lkDistribution = {
		'16-25': 0,
		'6-15': 0,
		'1-5': 0,
		'none': 0,
		'total': participants.length,
	};

	for (const participant of participants) {
		let lk;

		if (participant?.data) {
			lk = participant.data.lk;
		}

		if (participant?.user) {
			lk = participant.user.lk;
		}

		if (!lk) {
			lkDistribution.none += 1;
		} else if (lk <= 5) {
			lkDistribution['1-5'] += 1;
		} else if (lk <= 15) {
			lkDistribution['6-15'] += 1;
		} else if (lk <= 25) {
			lkDistribution['16-25'] += 1;
		}
	}

	return lkDistribution;
}
