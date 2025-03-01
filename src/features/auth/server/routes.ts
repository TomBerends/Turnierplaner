import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import { signInSchema, signUpSchema } from '../schemas';
import { sessionMiddleware } from '@/lib/session-middleware';
import zodObjectId from '@/lib/zod-object-id';

const tags = ['Authentifikation'];

export const getSession = createRoute({
	path: '/session',
	method: 'get',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						sessionID: zodObjectId,
						user: z.object({
							userID: zodObjectId,
							email: z.string(),
							username: z.string(),
							lk: z.number(),
						}),
					}),
				},
			},
			description: '',
		},
	},
});

export const getUser = createRoute({
	path: '/user',
	method: 'get',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						userID: zodObjectId,
						email: z.string(),
						username: z.string(),
						lk: z.number(),
					}),
				},
			},
			description: '',
		},
	},
});

export const register = createRoute({
	path: '/register',
	method: 'post',
	tags,
	request: {
		body: {
			content: {
				'application/json': {
					schema: signUpSchema.openapi({
						example: {
							email: 'maxi.musterfrau@gmail.com',
							username: 'maxi_musterfrau',
							password: 'passwort123',
						},
					}),
				},
			},
		},
	},
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({}),
				},
			},
			description: '',
		},
	},
});

export const login = createRoute({
	path: '/login',
	method: 'post',
	tags,
	request: {
		body: {
			content: {
				'application/json': {
					schema: signInSchema.openapi({
						example: {
							email: 'maxi.musterfrau@gmail.com',
							password: 'passwort123',
						},
					}),
				},
			},
		},
	},
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({}),
				},
			},
			description: '',
		},
		[Status.UNAUTHORIZED]: {
			content: {
				'application/json': {
					schema: z
						.object({
							message: z.string(),
						})
						.openapi({
							example: {
								message:
									'Nutzer existiert nicht oder Passwort ungültig!',
							},
						}),
				},
			},
			description: 'Unauthorized!',
		},
	},
});

export const logout = createRoute({
	path: '/logout',
	method: 'post',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({}),
				},
			},
			description: '',
		},
	},
});

export type GetSession = typeof getSession;
export type GetUser = typeof getUser;
export type Register = typeof register;
export type Login = typeof login;
export type Logout = typeof logout;

export default { getSession, getUser, register, login, logout } as const;
