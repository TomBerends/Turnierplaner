import { dbConnection } from '@/lib/db-connection';
import Participant, { ParticipantDocument } from '@/models/participant';
import Tournament, { TournamentAttributes } from '@/models/tournament';
import { UserDocument } from '@/models/user';
import { createEmptyTree } from '@/features/tournament/server/tree-generation';

export async function getTournament(tournamentID: string) {
	await dbConnection();

	return Tournament.findById(tournamentID);
}

export async function getParticipants(tournamentID: string) {
	const tournament = await getTournament(tournamentID);
	if (!tournament) {
		return undefined;
	}

	return Promise.all(
		tournament.participants.map(async (participantID) => {
			await dbConnection();
			const participant: ParticipantDocument | null =
				await Participant.findById(participantID);
			if (!participant) {
				return undefined;
			}

			return participant.toDTO();
		}),
	);
}

export async function createTournament(
	owner: UserDocument,
	tournamentAttributes: Omit<
		TournamentAttributes,
		'admins' | 'participants' | 'participantRequests'
	>,
) {
	const tournament = new Tournament({
		admins: [owner],
		...tournamentAttributes,
	});

	await dbConnection();
	tournament.tree = (
		await createEmptyTree(tournament.maxNumberOfParticipants)
	)._id;
	return await tournament.save();
}
