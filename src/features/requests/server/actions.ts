import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { UserDocument } from '@/models/user';

export async function getRequests(user: UserDocument) {
	await dbConnection();

	const tournamentsWithRequests: TournamentDocument[] = await Tournament.find(
		{
			admins: user,
			participantRequests: { $not: { $size: 0 } },
		},
	);
	return { tournamentsWithRequests };
}
