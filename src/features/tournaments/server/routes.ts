import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import { sessionMiddleware } from '@/lib/session-middleware';
import { tournamentDTOSchema } from '@/models/tournament';

const tags = ['Turniere'];

export const listTournaments = createRoute({
	path: '/',
	method: 'get',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						adminTournaments: z.array(tournamentDTOSchema),
						registeredTournaments: z.array(tournamentDTOSchema),
						requestedTournaments: z.array(tournamentDTOSchema),
					}),
				},
			},
			description: '',
		},
	},
});

export type ListTournaments = typeof listTournaments;

export default { listTournaments } as const;
