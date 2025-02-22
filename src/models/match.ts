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

export interface MatchAttributes {
	participantA: Types.ObjectId;
	participantB: Types.ObjectId;
	wonSetsA: number;
	wonSetsB: number;
}

type MatchModel = Model<MatchAttributes, {}, MatchMethods, MatchVirtuals>;

interface MatchMethods {
	isGameOver: () => boolean;
	getWinner: () => Promise<ParticipantDocument | undefined>;
	lk: () => Promise<ParticipantDocument | undefined>;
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

const Match: MatchModel =
	models?.Match || model<MatchAttributes, MatchModel>('Match', matchSchema);
export default Match;
