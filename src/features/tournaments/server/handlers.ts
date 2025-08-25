import * as Status from '@/lib/http-status-codes';
import { AppHandler } from '@/lib/types';
import { ListTournaments } from './routes';
import * as actions from './actions';

export const listTournaments: AppHandler<ListTournaments> = async (c) => {
	const user = c.get('user');
	const tournaments = await actions.listTournaments(user);

	return c.json(tournaments, Status.OK);
};

export default { listTournaments } as const;
