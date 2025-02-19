import { dbConnection } from '@/lib/db-connection';
import Participant, { ParticipantDocument } from '@/models/participant';
import Tournament from '@/models/tournament';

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
