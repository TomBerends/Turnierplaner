import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { turnierSchema } from '@/features/tournament/schemas';
import mongoose from 'mongoose';
import Tournament from '@/models/tournament';
import { sessionMiddleware } from '@/lib/session-middleware';

const app = new Hono().post(
	'/',
	sessionMiddleware,
	zValidator('json', turnierSchema),
	async (c) => {
		const {
			name,
			startDate,
			endDate,
			maxNumberOfParticipants,
			requirePlayerLicense,
			applicationType,
		} = c.req.valid('json');
		const admin = c.get('user');

		await mongoose.connect(process.env.DB_URI!);

		const tournament = new Tournament({
			name,
			admins: [admin],
			startDate: startDate,
			endDate: endDate,
			maxNumberOfParticipants: maxNumberOfParticipants,
			requirePlayerLicense: requirePlayerLicense,
			applicationType,
		});
		await tournament.save();

		return c.json({ success: true, data: tournament });
	},
);

export default app;
