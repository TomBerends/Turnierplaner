import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import {
	tournamentCreationSchema,
	tournamentRegistrationSchema,
} from '@/features/tournament/schemas';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { sessionMiddleware } from '@/lib/session-middleware';
import { dbConnection } from '@/lib/db-connection';
import ParticipantData from '@/models/participant-data';
import Participant, { ParticipantDocument } from '@/models/participant';
import { decodeSession, getSessionCookie } from '@/lib/session';
import User, { UserDocument } from '@/models/user';
import {
	createTournament,
	getTournament,
	getTournamentTree,
	processTreeDocumentForFrontendConsumption,
	deleteTournament,
	getParticipants,
} from './actions';
import {
	clearRevisionedTreeLayers,
	createEmptyTree,
	genFirstLayer,
	populateFirstLayer,
} from '@/features/tournament/server/tree-generation';
import Tree, { TreeDocument } from '@/models/tree';

const app = new Hono()
	.get('/:tournamentID', async (c) => {
		const { tournamentID } = c.req.param();

		const tournament = getTournament(tournamentID);

		return c.json({ success: true, data: tournament });
	})
	.get('/:tournamentID/participants', async (c) => {
		const { tournamentID } = c.req.param();

		const participants = getParticipants(tournamentID);

		return c.json({ succes: true, data: participants });
	})
	.delete('/:tournamentID', sessionMiddleware, async (c) => {
		try {
			const user = c.get('user');
			const { tournamentID } = c.req.param();

			await deleteTournament(tournamentID, user);
			return c.json({
				success: true,
				message: 'Turnier erfolgreich gelöscht',
			});
		} catch (error) {
			return c.json(
				{
					success: false,
					message: error instanceof Error ? error.message : 'Fehler',
				},
				400,
			);
		}
	})
	.get('/:tournamentID/tree', async (c) => {
		const { tournamentID } = c.req.param();

		const tree: TreeDocument | null = await getTournamentTree(tournamentID);
		if (!tree) {
			return c.json({ success: false }, 404);
		}

		const processedTree =
			await processTreeDocumentForFrontendConsumption(tree);

		return c.json({ success: true, data: processedTree });
	})
	.post(
		'/',
		sessionMiddleware,
		zValidator('json', tournamentCreationSchema),
		async (c) => {
			const tournamentAttributes = c.req.valid('json');
			const user = c.get('user');
			const tournament = await createTournament(
				user,
				tournamentAttributes,
			);

			return c.json({ success: true, data: tournament });
		},
	)
	.post(
		'/registration',
		zValidator('json', tournamentRegistrationSchema),
		async (c) => {
			const { tournamentID, name, lk } = c.req.valid('json');

			await dbConnection();

			const tournament: TournamentDocument | null =
				await Tournament.findById(tournamentID);
			if (!tournament) {
				return c.json(
					{ success: false, message: 'Tournament not found!' },
					404,
				);
			}

			if (tournament.leftCapacity() < 1) {
				return c.json(
					{
						success: false,
						message: 'Tournament participant capacity reached!',
					},
					406,
				);
			}

			let participant;

			if (!name) {
				const sessionToken = getSessionCookie(c);

				if (!sessionToken) {
					return c.json(
						{ success: false, message: 'Unauthorized!' },
						401,
					);
				}

				const sessionPayload = await decodeSession(sessionToken);
				if (!sessionPayload) {
					return c.json(
						{
							success: false,
							message: 'Failed to verify session!',
						},
						401,
					);
				}

				const { userID } = sessionPayload;
				const user: UserDocument | null = await User.findById(userID);
				if (!user) {
					return c.json(
						{ success: false, message: 'Invalid session data!' },
						401,
					);
				}

				participant = new Participant({
					user,
				});
				await participant.save();
			} else {
				const participantData = new ParticipantData({ name, lk });
				await participantData.save();

				participant = new Participant({
					data: participantData,
				});
				await participant.save();
			}

			tournament.addParticipant(participant._id);

			const participants: ParticipantDocument[] = [];
			for (let i = 0; i < tournament.participants.length; i++) {
				const participant = await Participant.findById(
					tournament.participants[i],
				);
				if (!participant) {
					continue;
				}
				participants.push(participant);
			}

			const firstLayer = await genFirstLayer(participants);

			const tree =
				(await Tree.findById(tournament.tree)) ||
				(await createEmptyTree(tournament.maxNumberOfParticipants));
			await populateFirstLayer(tree, firstLayer);
			await clearRevisionedTreeLayers(tree);

			await tournament.save();

			return c.json({ success: true, data: participant });
		},
	)
	.patch('/:tournamentID/lock', sessionMiddleware, async (c) => {
		const { tournamentID } = c.req.param();

		await dbConnection();

		const tournament = await Tournament.findById(tournamentID);
		if (!tournament) {
			return c.json(
				{ success: false, message: 'Turnier nicht gefunden' },
				404,
			);
		}

		tournament.locked = true;
		await tournament.save();

		return c.json({ success: true, message: 'Turnier wurde gesperrt' });
	})
	.get('/:tournamentID/status', async (c) => {
		const { tournamentID } = c.req.param();
		const tournament = await Tournament.findById(tournamentID);

		if (!tournament) {
			return c.json(
				{ success: false, message: 'Turnier nicht gefunden' },
				404,
			);
		}

		return c.json({ success: true, isLocked: tournament.locked });
	});

export default app;
