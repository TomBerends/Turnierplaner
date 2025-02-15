import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { turnierSchema } from '@/features/tournament/schemas';
import mongoose from 'mongoose';
import Tournament from '@/models/tournament';

const app = new Hono().post(
	'/',
	zValidator('json', turnierSchema),
	async (c) => {
		const {
			name,
			admins,
			startDate,
			endDate,
			maxNumberOfParticipants,
			requirePlayerLicense,
			applicationType,
		} = c.req.valid('json');

		await mongoose.connect(process.env.DB_URI!);

		const tournament = new Tournament({
			name,
			admins,
			startDate: startDate,
			endDate: endDate,
			maxNumberOfParticipants: maxNumberOfParticipants,
			requirePlayerLicense: requirePlayerLicense,
			applicationType,
		});
		await tournament.save();

		return c.json({ success: true, data: tournament });
		return c.json({ success: true, data: { tournament } });
	},
);

export default app;
