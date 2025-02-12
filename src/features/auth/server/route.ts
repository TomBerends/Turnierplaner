import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { signInSchema, signUpSchema } from '@/features/auth/schemas';
import mongoose from 'mongoose';
import User from '@/models/User';

const app = new Hono()
	.post('/sign-in', zValidator('json', signInSchema), async (c) => {
		const { email, password } = c.req.valid('json');

		await mongoose.connect(process.env.DB_URI!);

		const user = await User.findOne({ email });

		// @ts-expect-error model implemented without ts
		if (!user || !user.isPasswordValid(password)) {
			return c.json({ success: false }, 400);
		}

		return c.json({ success: true });
	})
	.post('/sign-up', zValidator('json', signUpSchema), async (c) => {
		const { email, password } = c.req.valid('json');

		await mongoose.connect(process.env.DB_URI!);

		const user = new User({ email, userName: '' });

		// @ts-expect-error model implemented without ts
		user.setPassword(password);

		await user.save();

		return c.json({ success: true, data: { email } });
	});

export default app;
