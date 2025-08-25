import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { UserDocument } from '@/models/user';
import Participant from '@/models/participant';

export async function listTournaments(user: UserDocument) {
	await dbConnection();

	const adminTournaments: TournamentDocument[] = await Tournament.find({
		admins: user,
	});

	const userParticipants: UserDocument[] = await Participant.find({
		user,
	});
	const registeredTournaments: TournamentDocument[] = await Tournament.find({
		participants: { $in: userParticipants },
	});
	const requestedTournaments: TournamentDocument[] = await Tournament.find({
		participantRequests: { $in: userParticipants },
	});

	return {
		adminTournaments: await Promise.all(
			adminTournaments.map((tournament) => tournament.toDTO()),
		),
		registeredTournaments: await Promise.all(
			registeredTournaments.map((tournament) => tournament.toDTO()),
		),
		requestedTournaments: await Promise.all(
			requestedTournaments.map((tournament) => tournament.toDTO()),
		),
	};
}
