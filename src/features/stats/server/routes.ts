import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import { sessionMiddleware } from '@/lib/session-middleware';

const tags = ['Statistik'];

export const getStats = createRoute({
	path: '/',
	method: 'get',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						numberOfTournaments: z.number().int(),
						tournaments: z.array(
							z.object({
								tournamentName: z.string(),
								numberOfParticipants: z.number().int(),
							}),
						),
						lkDistribution: z.object({
							'16-25': z.number().int(),
							'6-15': z.number().int(),
							'1-5': z.number().int(),
							'none': z.number().int(),
							'total': z.number().int(),
						}),
					}),
				},
			},
			description: '',
		},
	},
});

export type GetStats = typeof getStats;

export default { getStats } as const;
