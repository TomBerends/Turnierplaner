import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import zodObjectId from '@/lib/zod-object-id';
import { ApplicationType } from '@/models/attributes/application-type';
import { sessionMiddleware } from '@/lib/session-middleware';
import { tournamentCreationSchema } from '@/features/tournament/schemas';
import { tournamentDTOSchema } from '@/models/tournament';
import { participantDTOSchema } from '@/models/participant';
import { nonFailingSessionMiddleware } from '@/lib/non-failing-session-middleware';

const tags = ['Turnier'];

export const createTournament = createRoute({
	path: '/',
	method: 'post',
	tags,
	request: {
		body: {
			content: {
				'application/json': {
					schema: tournamentCreationSchema,
				},
			},
		},
	},
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						tournamentID: zodObjectId,
						name: z.string(),
						admins: z.array(zodObjectId),
						startDate: z.coerce.date().optional(),
						endDate: z.coerce.date().optional(),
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
				},
			},
			description: '',
		},
	},
});

export const getTournament = createRoute({
	path: '/:tournamentID',
	method: 'get',
	tags,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: tournamentDTOSchema,
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const getTournamentParticipants = createRoute({
	path: '/:tournamentID/participants',
	method: 'get',
	tags,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.array(
						z.object({
							user: z
								.object({
									_id: z.string(),
									email: z.string(),
									username: z.string(),
									firstName: z.string().optional(),
									lastName: z.string().optional(),
									avatarSrc: z.string().optional(),
									avatarData: z.string().optional(),
									lk: z.number().optional(),
									hash: z.string(),
									salt: z.string(),
								})
								.optional(),
							participantData: z
								.object({
									_id: zodObjectId,
									name: z.string(),
									lk: z.number().int().optional(),
								})
								.optional(),
						}),
					),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const getTournamentRequests = createRoute({
	path: '/:tournamentID/requests',
	method: 'get',
	tags,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: participantDTOSchema,
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const acceptTournamentRequest = createRoute({
	path: '/:tournamentID/request/:requestID/accept',
	method: 'post',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.FORBIDDEN]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.CONFLICT]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const rejectTournamentRequest = createRoute({
	path: '/:tournamentID/request/:requestID/reject',
	method: 'post',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.FORBIDDEN]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const getTournamentTree = createRoute({
	path: '/:tournamentID/tree',
	method: 'get',
	tags,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						treeID: zodObjectId,
						nodes: z.array(
							z
								.object({
									type: z.string(),
									participant: z
										.object({
											userID: zodObjectId.nullable(),
											name: z.string(),
											lk: z.number().int().optional(),
										})
										.optional(),
								})
								.or(
									z.object({
										type: z.string(),
										matchID: zodObjectId,
										participantA: z
											.object({
												userID: zodObjectId.nullable(),
												name: z.string(),
												lk: z.number().int().optional(),
											})
											.optional(),
										participantB: z
											.object({
												userID: zodObjectId.nullable(),
												name: z.string(),
												lk: z.number().int().optional(),
											})
											.optional(),
										wonSetsA: z.number().int(),
										wonSetsB: z.number().int(),
									}),
								)
								.nullish(),
						),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const registerForTournament = createRoute({
	path: '/:tournamentID/register',
	method: 'post',
	tags,
	middleware: nonFailingSessionMiddleware,
	request: {
		body: {
			content: {
				'application/json': {
					schema: z.object({
						name: z.string().optional(),
						lk: z.number().int().optional(),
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
		[Status.UNAUTHORIZED]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.CONFLICT]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const removeParticipant = createRoute({
	path: '/:tournamentID/participant/:participantID',
	method: 'delete',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({}),
				},
			},
			description: '',
		},
		[Status.FORBIDDEN]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.CONFLICT]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const startTournament = createRoute({
	path: '/:tournamentID/start',
	method: 'post',
	tags,
	middleware: sessionMiddleware,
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
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const getTournamentStatus = createRoute({
	path: '/:tournamentID/status',
	method: 'get',
	tags,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({
						isLocked: z.boolean(),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export const deleteTournament = createRoute({
	path: '/:tournamentID',
	method: 'delete',
	tags,
	middleware: sessionMiddleware,
	responses: {
		[Status.OK]: {
			content: {
				'application/json': {
					schema: z.object({}),
				},
			},
			description: '',
		},
		[Status.FORBIDDEN]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
		[Status.NOT_FOUND]: {
			content: {
				'application/json': {
					schema: z.object({
						message: z.string(),
					}),
				},
			},
			description: '',
		},
	},
});

export type CreateTournament = typeof createTournament;
export type GetTournament = typeof getTournament;
export type GetTournamentParticipants = typeof getTournamentParticipants;
export type GetTournamentRequests = typeof getTournamentRequests;
export type AcceptTournamentRequest = typeof acceptTournamentRequest;
export type RejectTournamentRequest = typeof rejectTournamentRequest;
export type GetTournamentTree = typeof getTournamentTree;
export type RegisterForTournament = typeof registerForTournament;
export type RemoveParticipant = typeof removeParticipant;
export type StartTournament = typeof startTournament;
export type GetTournamentStatus = typeof getTournamentStatus;
export type DeleteTournament = typeof deleteTournament;

export default {
	createTournament,
	getTournament,
	getTournamentParticipants,
	getTournamentRequests,
	acceptTournamentRequest,
	rejectTournamentRequest,
	getTournamentTree,
	registerForTournament,
	removeParticipant,
	startTournament,
	getTournamentStatus,
	deleteTournament,
} as const;
