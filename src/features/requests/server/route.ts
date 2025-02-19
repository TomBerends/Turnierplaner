import { Hono } from 'hono';
import { sessionMiddleware } from '@/lib/session-middleware';
import { getRequests } from '@/features/requests/server/actions';

const app = new Hono().get('/', sessionMiddleware, async (c) => {
	const user = c.get('user');

	const requests = getRequests(user);

	return c.json({
		success: true,
		data: requests,
	});
});

export default app;
