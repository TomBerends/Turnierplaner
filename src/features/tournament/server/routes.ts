import { createRoute, z } from '@hono/zod-openapi';
import * as Status from '@/lib/http-status-codes';
import zodObjectId from '@/lib/zod-object-id';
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
					schema: tournamentDTOSchema,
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
					schema: z.array(participantDTOSchema),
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
					schema: z.array(participantDTOSchema),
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
											userID: zodObjectId.optional(),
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
												userID: zodObjectId.optional(),
												name: z.string(),
												lk: z.number().int().optional(),
											})
											.optional(),
										participantB: z
											.object({
												userID: zodObjectId.optional(),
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
