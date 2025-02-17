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
import { decodeSession, getSessionCookie } from '@/lib/session';
import User, { UserDocument } from '@/models/user';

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
				city,
				postalCode,
				street,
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
				city,
				postalCode,
				street,
				applicationType,
			});
			await tournament.save();

			return c.json({ success: true, data: tournament });
		},
	)
	.post(
		'/registration',
		zValidator('json', tournamentRegistrationSchema),
		async (c) => {
			const { name, lk } = c.req.valid('json');
			if (name) {
				await dbConnection();

				const participantData = new ParticipantData({ name, lk });
				await participantData.save();

				const participant = new Participant({
					data: participantData._id,
				});
				await participant.save();
			} else {
				const sessionToken = getSessionCookie(c);

				if (!sessionToken) {
					return c.json({ message: 'Unauthorized!' }, 401);
				}

				const sessionPayload = await decodeSession(sessionToken);
				if (!sessionPayload) {
					return c.json(
						{ message: 'Failed to verify session!' },
						401,
					);
				}

				const { userID } = sessionPayload;

				await dbConnection();

				const user: UserDocument | null = await User.findById(userID);
				if (!user) {
					return c.json({ message: 'Invalid session data!' }, 401);
				}
				const participantData = new ParticipantData({
					name: user.username,
					lk: user.lk,
				});
				await participantData.save();

				const participant = new Participant({
					data: participantData._id,
				});
				await participant.save();
			}
			return c.json({ success: true });
		},
	);

export default app;
