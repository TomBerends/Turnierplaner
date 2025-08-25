import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import { sessionMiddleware } from '@/lib/session-middleware';
import { tournamentDTOSchema } from '@/models/tournament';

const tags = ['Beitrittsanfragen'];

export const listRequests = createRoute({
	path: '/',
	method: 'get',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.array(tournamentDTOSchema),
				},
			},
			description: '',
		},
	},
});

export type ListRequests = typeof listRequests;

export default { listRequests } as const;
