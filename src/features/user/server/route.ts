import { Hono } from 'hono';
import settings from '../settings/server/route';

const app = new Hono()
	.get('/:userID', (c) => {
		return c.json({});
	})
	.route('/:userID/settings', settings);

export default app;
