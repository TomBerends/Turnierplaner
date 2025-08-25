import { createRoute, z } from '@hono/zod-openapi';
import { patchMatchSchema } from '../schemas';
import * as Status from '@/lib/http-status-codes';
import zodObjectId from '@/lib/zod-object-id';

const tags = ['Spiel'];

export const patchMatch = createRoute({
	path: '/:matchID',
	method: 'patch',
	tags,
	request: {
		params: z.object({
			matchID: zodObjectId.openapi({
				param: {
					name: 'matchID',
					in: 'path',
					required: true,
				},
				required: ['matchID'],
				example: '',
			}),
		}),
		body: {
			content: {
				'application/json': {
					schema: patchMatchSchema.openapi({
						example: {
							treeID: '',
							treeIdx: 0,
							wonSetsA: 2,
							wonSetsB: 1,
						},
					}),
				},
			},
		},
	},
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z
						.object({
							message: z.string(),
						})
						.openapi({
							example: {
								message: 'Spiel konnte nicht gefunden werden!',
							},
						}),
				},
			},
			description: 'Not Found!',
		},
	},
});

export type PatchMatch = typeof patchMatch;

export default { patchMatch } as const;
