import 'server-only';
import { createMiddleware } from 'hono/factory';
import { decodeSession, getSessionCookie } from '@/lib/session';
import { dbConnection } from '@/lib/db-connection';
import Session, { SessionDocument } from '@/models/session';
import User, { UserDocument } from '@/models/user';

type SessionContext = {
	Variables: {
		session: SessionDocument;
		user: UserDocument;
	};
};

export const sessionMiddleware = createMiddleware<SessionContext>(
	async (c, next) => {
		const sessionToken = getSessionCookie(c);

		if (!sessionToken) {
			return c.json({ message: 'Unauthorized!' }, 401);
		}

		const sessionPayload = await decodeSession(sessionToken);
		if (!sessionPayload) {
			return c.json({ message: 'Failed to verify session!' }, 401);
		}

		const { sessionID, userID } = sessionPayload;

		await dbConnection();

		const session: SessionDocument | null =
			await Session.findById(sessionID);
		const user: UserDocument | null = await User.findById(userID);
		if (!session || !user) {
			return c.json({ message: 'Invalid session data!' }, 401);
		}

		c.set('session', session);
		c.set('user', user);

		await next();
	},
);
