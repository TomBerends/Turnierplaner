import 'server-only';
import { createMiddleware } from 'hono/factory';
import { decodeSession, getSessionCookie } from '@/lib/session';
import { dbConnection } from '@/lib/db-connection';
import Session, { SessionDocument } from '@/models/session';
import User, { UserDocument } from '@/models/user';

type SessionContext = {
	Variables: {
		session?: SessionDocument;
		user?: UserDocument;
	};
};

const getSessionData = async (sessionToken?: string) => {
	const sessionPayload = sessionToken
		? await decodeSession(sessionToken)
		: undefined;
	return (
		sessionPayload || {
			sessionID: undefined,
			userID: undefined,
		}
	);
};

export const nonFailingSessionMiddleware = createMiddleware<SessionContext>(
	async (c, next) => {
		const sessionToken = getSessionCookie(c);

		const { sessionID, userID } = await getSessionData(sessionToken);

		await dbConnection();

		const session: SessionDocument | undefined =
			(await Session.findById(sessionID)) || undefined;
		const user: UserDocument | undefined =
			(await User.findById(userID)) || undefined;

		c.set('session', session);
		c.set('user', user);

		await next();
	},
);
