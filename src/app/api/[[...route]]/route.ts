import { makeApp } from '@/lib/hono-router';
import { handle } from 'hono/vercel';
import auth from '@/features/auth/server';
import tournament from '@/features/tournament/server';
import tournaments from '@/features/tournaments/server';
import requests from '@/features/requests/server';
import match from '@/features/match/server';
import stats from '@/features/stats/server';

const app = makeApp();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const routes = app
	.route('/', auth)
	.route('/', tournament)
	.route('/', tournaments)
	.route('/', requests)
	.route('/', match)
	.route('/', stats);

export const GET = handle(app);
export const POST = handle(app);
export const PATCH = handle(app);
export const DELETE = handle(app);

export type AppType = typeof routes;
