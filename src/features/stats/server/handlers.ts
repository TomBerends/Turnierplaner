import * as Status from '@/lib/http-status-codes';
import { AppHandler } from '@/lib/types';
import { GetStats } from './routes';
import * as actions from './actions';

export const getStats: AppHandler<GetStats> = async (c) => {
	const user = c.get('user');
	const stats = await actions.getStats(user);

	return c.json(stats, Status.OK);
};

export default { getStats } as const;
