import * as Status from '@/lib/http-status-codes';
import { AppHandler } from '@/lib/types';
import { ListRequests } from './routes';
import { UserDocument } from '@/models/user';
import { TournamentDocument } from '@/models/tournament';
import { listTournamentsWithRequests } from './actions';

export const listRequests: AppHandler<ListRequests> = async (c) => {
	const user: UserDocument = c.get('user');

	const tournamentsWithRequests: TournamentDocument[] =
		await listTournamentsWithRequests(user._id);

	const tournaments = tournamentsWithRequests.map((tournament) => {
		return {
			tournamentID: tournament._id.toString(),
			participantRequests: tournament.participantRequests,
		};
	});

	return c.json({ tournaments }, Status.OK);
};

export default { listRequests } as const;
