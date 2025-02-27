import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import { sessionMiddleware } from '@/lib/session-middleware';
import zodObjectId from '@/lib/zod-object-id';
import { ApplicationType } from '@/models/attributes/application-type';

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
						adminTournaments: z.array(
							z.object({
								tournamentID: zodObjectId,
								name: z.string(),
								admins: z.array(zodObjectId),
								startDate: z.date().optional(),
								endDate: z.date().optional(),
								city: z.string(),
								postalCode: z.string(),
								street: z.string(),
								maxNumberOfParticipants: z.number().int(),
								applicationType: z.nativeEnum(ApplicationType),
								participants: z.array(zodObjectId),
								participantRequests: z.array(zodObjectId),
								treeID: zodObjectId.optional(),
								locked: z.boolean(),
							}),
						),
						registeredTournaments: z.array(
							z.object({
								tournamentID: zodObjectId,
								name: z.string(),
								admins: z.array(zodObjectId),
								startDate: z.date().optional(),
								endDate: z.date().optional(),
								city: z.string(),
								postalCode: z.string(),
								street: z.string(),
								maxNumberOfParticipants: z.number().int(),
								applicationType: z.nativeEnum(ApplicationType),
								participants: z.array(zodObjectId),
								participantRequests: z.array(zodObjectId),
								treeID: zodObjectId.optional(),
								locked: z.boolean(),
							}),
						),
						requestedTournaments: z.array(
							z.object({
								tournamentID: zodObjectId,
								name: z.string(),
								admins: z.array(zodObjectId),
								startDate: z.date().optional(),
								endDate: z.date().optional(),
								city: z.string(),
								postalCode: z.string(),
								street: z.string(),
								maxNumberOfParticipants: z.number().int(),
								applicationType: z.nativeEnum(ApplicationType),
								participants: z.array(zodObjectId),
								participantRequests: z.array(zodObjectId),
								treeID: zodObjectId.optional(),
								locked: z.boolean(),
							}),
						),
					}),
				},
			},
			description: '',
		},
	},
});

export type ListTournaments = typeof listTournaments;

export default { listTournaments } as const;
