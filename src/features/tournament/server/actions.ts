import { dbConnection } from '@/lib/db-connection';
import Tournament from '@/models/tournament';

export async function getTournament(tournamentID: string) {
	await dbConnection();

	return Tournament.findById(tournamentID);
}
