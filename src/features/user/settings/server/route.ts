import { Hono } from 'hono';

const app = new Hono()
	.get('/profile', (c) => {
		return c.json({});
	})
	.post('/profile', (c) => {
		return c.json({});
	});

export default app;
