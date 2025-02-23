import { Hono } from 'hono';
import { sessionMiddleware } from '@/lib/session-middleware';
import { getTournaments } from '@/features/tournaments/server/actions';

const app = new Hono();

app.get('/', sessionMiddleware, async (c) => {
	const user = c.get('user');
	const data = await getTournaments(user);
	return c.json({ success: true, data });
});

export default app;
