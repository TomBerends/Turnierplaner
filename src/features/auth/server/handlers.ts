import { AppHandler } from '@/lib/types';
import { GetSession, GetUser, Register, Login, Logout } from './routes';
import { dbConnection } from '@/lib/db-connection';
import User, { UserDocument } from '@/models/user';
import Session, { SessionDocument } from '@/models/session';
import {
	deleteSessionCookie,
	encodeSession,
	setSessionCookie,
} from '@/lib/session';
import * as Status from '@/lib/http-status-codes';

export const getSession: AppHandler<GetSession> = (c) => {
	const session = c.get('session');

	return c.json(session.toDTO(), Status.OK);
};

export const getUser: AppHandler<GetUser> = (c) => {
	const user = c.get('user');

	return c.json(user.toDTO(), Status.OK);
};

export const register: AppHandler<Register> = async (c) => {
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

	return c.json({}, Status.OK);
};

export const login: AppHandler<Login> = async (c) => {
	const { email, password } = c.req.valid('json');

	await dbConnection();

	const user: UserDocument | null = await User.findOne({ email });

	if (!user || !user.isPasswordValid(password)) {
		return c.json(
			{ message: 'Nutzer existiert nicht oder Passwort ist ungültig!' },
			Status.UNAUTHORIZED,
		);
	}

	const session: SessionDocument = new Session({
		user: user._id,
		expirationDate: Date.now(),
	});
	session.token = await encodeSession(session);
	await session.save();

	await setSessionCookie(c, session.token);

	return c.json({}, Status.OK);
};

export const logout: AppHandler<Logout> = async (c) => {
	const session = c.get('session');
	await dbConnection();
	await session.deleteOne();

	deleteSessionCookie(c);

	return c.json({}, Status.OK);
};

export default { getSession, getUser, register, login, logout } as const;
