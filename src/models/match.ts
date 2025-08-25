import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { dbConnection } from '@/lib/db-connection';
import Participant, { ParticipantDocument } from '@/models/participant';
import { z } from '@hono/zod-openapi';
import zodObjectId from '@/lib/zod-object-id';

export const matchAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	tournament: z.instanceof(Types.ObjectId).optional(),
	participantA: z.instanceof(Types.ObjectId),
	participantB: z.instanceof(Types.ObjectId),
	wonSetsA: z.number().int().min(0).max(2),
	wonSetsB: z.number().int().min(0).max(2),
});

export type MatchAttributes = z.infer<typeof matchAttributesSchema>;

export const matchDTOSchema = matchAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
		tournament: zodObjectId.optional(),
		participantA: zodObjectId,
		participantB: zodObjectId,
	});

export type MatchDTO = z.infer<typeof matchDTOSchema>;

type MatchModel = Model<MatchAttributes, {}, MatchMethods, MatchVirtuals>;

interface MatchMethods {
	isGameOver: () => boolean;
	getWinner: () => Promise<ParticipantDocument | undefined>;
	lk: () => Promise<ParticipantDocument | undefined>;
	toDTO: () => MatchDTO;
}

interface MatchVirtuals {
	winner?: Types.ObjectId;
}

export type MatchDocument = HydratedDocument<
	MatchAttributes,
	MatchMethods & MatchVirtuals
>;

const matchSchema: Schema<
	MatchAttributes,
	MatchModel,
	{},
	MatchMethods,
	MatchVirtuals
> = new Schema({
	tournament: {
		type: Schema.Types.ObjectId,
		ref: 'Tournament',
	},
	participantA: {
		type: Schema.Types.ObjectId,
		ref: 'Participant',
		required: true,
	},
	participantB: {
		type: Schema.Types.ObjectId,
		ref: 'Participant',
		required: true,
	},
	wonSetsA: {
		type: Number,
		default: 0,
		required: true,
	},
	wonSetsB: {
		type: Number,
		default: 0,
		required: true,
	},
});

matchSchema.method('isGameOver', function (this: MatchDocument) {
	return this.winner !== undefined;
});

matchSchema.virtual('winner', function (this: MatchDocument) {
	if (this.wonSetsA === 2) {
		return this.participantA;
	}
	if (this.wonSetsB === 2) {
		return this.participantB;
	}
	return undefined;
});

matchSchema.method('getWinner', async function (this: MatchDocument) {
	await dbConnection();

	return Participant.findById(this.winner);
});

matchSchema.method('lk', async function (this: MatchDocument) {
	return (await this.getWinner())?.lk();
});

matchSchema.method('toDTO', function (this: MatchDocument): MatchDTO {
	return {
		id: this._id.toString(),
		tournament: this.tournament?.toString(),
		participantA: this.participantA.toString(),
		participantB: this.participantB.toString(),
		wonSetsA: this.wonSetsA,
		wonSetsB: this.wonSetsB,
	};
});

const Match: MatchModel =
	models?.Match || model<MatchAttributes, MatchModel>('Match', matchSchema);
export default Match;
