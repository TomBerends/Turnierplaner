import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

export interface MatchAttributes {
	participantA: Types.ObjectId;
	participantB: Types.ObjectId;
	wonSetsA: number;
	wonSetsB: number;
}

type MatchModel = Model<MatchAttributes, {}, MatchMethods, MatchVirtuals>;

interface MatchMethods {
	isGameOver: () => boolean;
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

const Match: MatchModel =
	models?.Match || model<MatchAttributes, MatchModel>('Match', matchSchema);
export default Match;
