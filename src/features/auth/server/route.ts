import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { signInSchema, signUpSchema } from '@/features/auth/schemas';
import User, { UserDocument } from '@/models/user';
import {
	deleteSessionCookie,
	encodeSession,
	setSessionCookie,
} from '@/lib/session';
import { dbConnection } from '@/lib/db-connection';
import { sessionMiddleware } from '@/lib/session-middleware';
import Session, { SessionDocument } from '@/models/session';

const app = new Hono()
	.get('/session', sessionMiddleware, (c) => {
		const session = c.get('session');

		return c.json({ data: session });
	})
	.get('/user', sessionMiddleware, (c) => {
		const user = c.get('user');

		return c.json({ data: user });
	})
	.post('/register', zValidator('json', signUpSchema), async (c) => {
		const { email, password, username } = c.req.valid('json');

		await dbConnection();

		const user: UserDocument = new User({ email, username });
		user.setPassword(password);
		await user.save();

		const session: SessionDocument = new Session({
			user: user._id,
			expirationDate: Date.now(),
		});
		session.token = await encodeSession(session);
		await session.save();

		await setSessionCookie(c, session.token);

		return c.json({ success: true, data: { user } });
	})
	.post('/login', zValidator('json', signInSchema), async (c) => {
		const { email, password } = c.req.valid('json');

		await dbConnection();

		const user: UserDocument | null = await User.findOne({ email });

		if (!user || !user.isPasswordValid(password)) {
			return c.json({ success: false }, 400);
		}

		const session: SessionDocument = new Session({
			user: user._id,
			expirationDate: Date.now(),
		});
		session.token = await encodeSession(session);
		await session.save();

		await setSessionCookie(c, session.token);

		return c.json({ success: true, data: { user } });
	})
	.post('/logout', sessionMiddleware, async (c) => {
		const session = c.get('session');
		await dbConnection();
		await session.deleteOne();

		deleteSessionCookie(c);

		return c.json({ success: true });
	});

export default app;
