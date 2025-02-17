import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import {
	tournamentCreationSchema,
	tournamentRegistrationSchema,
} from '@/features/tournament/schemas';
import Tournament from '@/models/tournament';
import { sessionMiddleware } from '@/lib/session-middleware';
import { dbConnection } from '@/lib/db-connection';
import ParticipantData from '@/models/participant-data';
import Participant from '@/models/participant';

const app = new Hono()
	.post(
		'/',
		sessionMiddleware,
		zValidator('json', tournamentCreationSchema),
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

			await dbConnection();

			const tournament = new Tournament({
				name,
				admins: [admin],
				startDate,
				endDate,
				maxNumberOfParticipants,
				requirePlayerLicense,
				applicationType,
			});
			await tournament.save();

			return c.json({ success: true, data: tournament });
		},
	)
	.post(
		'/registration',
		sessionMiddleware,
		zValidator('json', tournamentRegistrationSchema),
		async (c) => {
			const { name, lk } = c.req.valid('json');

			await dbConnection();

			const participantData = new ParticipantData({ name, lk });
			await participantData.save();

			const participant = new Participant({ data: participantData._id });
			await participant.save();

			return c.json({ success: true });
		},
	);

export default app;
