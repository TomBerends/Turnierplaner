import 'server-only';

import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import {
	AUTH_COOKIE,
	SESSION_EXPIRATION_TIME_SECONDS,
} from '@/features/auth/constants';
import { Context } from 'hono';
import { sign, verify } from 'hono/jwt';
import { SignatureAlgorithm } from 'hono/utils/jwt/jwa';
import { SessionDocument } from '@/models/session';

const signatureAlgorithm: SignatureAlgorithm = 'HS512';

export async function encodeSession(session: SessionDocument) {
	const payload = {
		sessionID: session._id,
		userID: session.user,
	};
	return await sign(payload, process.env.SESSION_SECRET!, signatureAlgorithm);
}

export async function decodeSession(token: string) {
	return await verify(token, process.env.SESSION_SECRET!, signatureAlgorithm);
}

export async function setSessionCookie(c: Context, token: string) {
	setCookie(c, AUTH_COOKIE, token, {
		path: '/',
		httpOnly: true,
		secure: true,
		sameSite: 'strict',
		maxAge: SESSION_EXPIRATION_TIME_SECONDS,
	});
}

export function getSessionCookie(c: Context) {
	return getCookie(c, AUTH_COOKIE);
}

export function deleteSessionCookie(c: Context) {
	deleteCookie(c, AUTH_COOKIE);
}
