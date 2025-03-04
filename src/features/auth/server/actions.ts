'use server';

import { AUTH_COOKIE } from '@/features/auth/constants';
import { cookies } from 'next/headers';
import { decodeSession } from '@/lib/session';
import { dbConnection } from '@/lib/db-connection';
import Session from '@/models/session';
import User from '@/models/user';

export async function getSessionToken() {
	const cookieStore = await cookies();
	const session = cookieStore.get(AUTH_COOKIE);

	if (!session) {
		return null;
	}

	return session.value;
}

export async function getSession(token?: string | null | undefined) {
	token = token || (await getSessionToken());
	if (!token) {
		return null;
	}

	const { sessionID } = await decodeSession(token);

	await dbConnection();

	return Session.findById(sessionID);
}

export async function getUser(token?: string | null | undefined) {
	token = token || (await getSessionToken());
	if (!token) {
		return null;
	}

	const { userID } = await decodeSession(token);

	await dbConnection();

	return User.findById(userID);
}
