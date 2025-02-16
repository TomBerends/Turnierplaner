import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

interface IMatch {
	participantA: Types.ObjectId;
	participantB: Types.ObjectId;
	wonSetsA: number;
	wonSetsB: number;
}

type MatchModel = Model<IMatch, {}, MatchMethods, MatchVirtuals>;

interface MatchMethods {
	isGameOver: () => boolean;
}

interface MatchVirtuals {
	winner?: Types.ObjectId;
}

export type MatchDocument = HydratedDocument<
	IMatch,
	MatchMethods & MatchVirtuals
>;

const matchSchema: Schema<IMatch, MatchModel, {}, MatchMethods, MatchVirtuals> =
	new Schema({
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
	models.Match || model<IMatch, MatchModel>('Match', matchSchema);
export default Match;
