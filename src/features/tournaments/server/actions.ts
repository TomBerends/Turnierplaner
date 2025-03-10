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
		adminTournaments: adminTournaments.map((tournament) => {
			return {
				tournamentID: tournament._id.toString(),
				name: tournament.name,
				admins: tournament.admins.map((id) => id.toString()),
				startData: tournament.startDate,
				endDate: tournament.endDate,
				city: tournament.city,
				postalCode: tournament.postalCode,
				street: tournament.street,
				maxNumberOfParticipants: tournament.maxNumberOfParticipants,
				applicationType: tournament.applicationType,
				participants: tournament.participants.map((id) =>
					id.toString(),
				),
				participantRequests: (tournament.participantRequests ?? []).map(
					(id) => id.toString(),
				),
				tree: tournament.tree?.toString(),
				locked: tournament.locked,
			};
		}),
		registeredTournaments: registeredTournaments.map((tournament) => {
			return {
				tournamentID: tournament._id.toString(),
				name: tournament.name,
				admins: tournament.admins.map((id) => id.toString()),
				startData: tournament.startDate,
				endDate: tournament.endDate,
				city: tournament.city,
				postalCode: tournament.postalCode,
				street: tournament.street,
				maxNumberOfParticipants: tournament.maxNumberOfParticipants,
				applicationType: tournament.applicationType,
				participants: tournament.participants.map((id) =>
					id.toString(),
				),
				participantRequests: (tournament.participantRequests ?? []).map(
					(id) => id.toString(),
				),
				tree: tournament.tree?.toString(),
				locked: tournament.locked,
			};
		}),
		requestedTournaments: requestedTournaments.map((tournament) => {
			return {
				tournamentID: tournament._id.toString(),
				name: tournament.name,
				admins: tournament.admins.map((id) => id.toString()),
				startData: tournament.startDate,
				endDate: tournament.endDate,
				city: tournament.city,
				postalCode: tournament.postalCode,
				street: tournament.street,
				maxNumberOfParticipants: tournament.maxNumberOfParticipants,
				applicationType: tournament.applicationType,
				participants: tournament.participants.map((id) =>
					id.toString(),
				),
				participantRequests: (tournament.participantRequests ?? []).map(
					(id) => id.toString(),
				),
				tree: tournament.tree?.toString(),
				locked: tournament.locked,
			};
		}),
	};
}
