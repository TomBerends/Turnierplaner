import { Hono } from 'hono';
import { handle } from 'hono/vercel';
import auth from '@/features/auth/server/route';
import tournament from '@/features/tournament/server/route';
import tournaments from '@/features/tournaments/server/route';
import requests from '@/features/requests/server/route';

const app = new Hono().basePath('/api');

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const routes = app
	.route('/auth', auth)
	.route('/tournament', tournament)
	.route('/tournaments', tournaments)
	.route('/requests', requests);

export const GET = handle(app);
export const POST = handle(app);

export type AppType = typeof routes;
