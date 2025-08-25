import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { ApplicationType } from '@/models/attributes/application-type';
import { z } from '@hono/zod-openapi';
import zodObjectId from '@/lib/zod-object-id';
import Participant, { participantDTOSchema } from '@/models/participant';
import { dbConnection } from '@/lib/db-connection';

export const tournamentAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	name: z.string().trim(),
	admins: z.array(z.instanceof(Types.ObjectId)),
	startDate: z.date().optional(),
	endDate: z.date().optional(),
	city: z.string().trim(),
	postalCode: z.string().length(5).trim(),
	street: z.string().trim(),
	applicationType: z.nativeEnum(ApplicationType),
	maxNumberOfParticipants: z.number().int().min(2).max(128),
	participants: z.array(z.instanceof(Types.ObjectId)),
	participantRequests: z.array(z.instanceof(Types.ObjectId)),
	tree: z.instanceof(Types.ObjectId).optional(),
	winner: z.instanceof(Types.ObjectId).optional(),
	locked: z.boolean(),
});

export type TournamentAttributes = z.infer<typeof tournamentAttributesSchema>;

export const tournamentDTOSchema = tournamentAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
		admins: z.array(zodObjectId),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		applicationType: z.string().refine((val) => val in ApplicationType),
		participants: z.array(zodObjectId),
		participantRequests: z.array(zodObjectId),
		tree: zodObjectId.optional(),
		winner: participantDTOSchema.optional(),
	});

export type TournamentDTO = z.infer<typeof tournamentDTOSchema>;

type TournamentModel = Model<TournamentAttributes, {}, TournamentMethods>;

interface TournamentMethods {
	leftCapacity: () => number;
	addRequest: (request: Types.ObjectId) => void;
	addParticipant: (participant: Types.ObjectId) => void;
	toDTO: () => Promise<TournamentDTO>;
}

export type TournamentDocument = HydratedDocument<
	TournamentAttributes,
	TournamentMethods
>;

const tournamentSchema: Schema<
	TournamentAttributes,
	TournamentModel,
	TournamentMethods
> = new Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	admins: {
		type: [Schema.Types.ObjectId],
		ref: 'User',
		required: true,
	},
	startDate: {
		type: Date,
	},
	endDate: {
		type: Date,
	},
	maxNumberOfParticipants: {
		type: Number,
		required: true,
		default: 16,
	},
	city: {
		type: String,
	},
	postalCode: {
		type: String,
	},
	street: {
		type: String,
	},
	applicationType: {
		type: String,
		default: ApplicationType.ADMIN_ONLY,
		required: true,
		enum: ApplicationType,
	},
	participants: {
		type: [Schema.Types.ObjectId],
		ref: 'Participant',
		required: true,
		default: [],
	},
	participantRequests: {
		type: [Schema.Types.ObjectId],
		ref: 'Participant',
		required: true,
		default: [],
	},
	tree: {
		type: Schema.Types.ObjectId,
		ref: 'Tree',
	},
	winner: {
		type: Schema.Types.ObjectId,
		ref: 'Participant',
	},
	locked: {
		type: Boolean,
		default: false,
	},
});

tournamentSchema.method('leftCapacity', function (this: TournamentDocument):
	| number
	| undefined {
	return this.maxNumberOfParticipants - this.participants.length;
});

tournamentSchema.method(
	'addRequest',
	function (this: TournamentDocument, request: Types.ObjectId): void {
		this.participantRequests.push(request);
	},
);

tournamentSchema.method(
	'addParticipant',
	function (this: TournamentDocument, participant: Types.ObjectId): void {
		this.participants.push(participant);
	},
);

tournamentSchema.method(
	'toDTO',
	async function (this: TournamentDocument): Promise<TournamentDTO> {
		let winner;
		if (this.winner) {
			await dbConnection();
			winner = await Participant.findById(this.winner);
		}

		return {
			id: this._id.toString(),
			name: this.name,
			admins: this.admins.map((id) => id.toString()),
			startDate: this.startDate?.toString(),
			endDate: this.endDate?.toString(),
			city: this.city,
			postalCode: this.postalCode,
			street: this.street,
			maxNumberOfParticipants: this.maxNumberOfParticipants,
			applicationType: this.applicationType.toString(),
			participants: this.participants.map((id) => id.toString()),
			participantRequests: (this.participantRequests ?? []).map((id) =>
				id.toString(),
			),
			tree: this.tree?.toString(),
			winner: winner ? await winner.toDTO() : undefined,
			locked: this.locked,
		};
	},
);

const Tournament: TournamentModel =
	models?.Tournament ||
	model<TournamentAttributes, TournamentModel>(
		'Tournament',
		tournamentSchema,
	);
export default Tournament;
