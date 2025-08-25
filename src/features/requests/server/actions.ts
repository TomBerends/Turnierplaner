import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import mongoose from 'mongoose';

export async function listTournamentsWithRequests(
	userID: mongoose.Types.ObjectId,
) {
	await dbConnection();

	const tournamentsWithRequests: TournamentDocument[] = await Tournament.find(
		{
			admins: userID,
			participantRequests: { $not: { $size: 0 } },
		},
	);

	return tournamentsWithRequests;
}
