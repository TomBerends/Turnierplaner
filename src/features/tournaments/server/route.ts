import { Hono } from 'hono';
import { sessionMiddleware } from '@/lib/session-middleware';
import { getTournaments } from '@/features/tournaments/server/actions';

const app = new Hono().get('/', sessionMiddleware, async (c) => {
	const user = c.get('user');

	const data = getTournaments(user);

	return c.json({
		success: true,
		data,
	});
});

export default app;
