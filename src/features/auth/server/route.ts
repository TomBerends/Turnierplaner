import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { signInSchema, signUpSchema } from '@/features/auth/schemas';

const app = new Hono()
	.post('/sign-in', zValidator('json', signInSchema), async (c) => {
		const { email, password } = c.req.valid('json');

		console.log({ email, password });

		return c.json({ email, password });
	})
	.post('/sign-up', zValidator('json', signUpSchema), async (c) => {
		const { email, password } = c.req.valid('json');

		console.log({ email, password });

		return c.json({ email, password });
	});

export default app;
