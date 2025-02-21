import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

export interface TournamentTreeAttributes {
	match?: Types.ObjectId;
	leftChild?: Types.ObjectId;
	rightChild?: Types.ObjectId;
}

type TournamentTreeModel = Model<TournamentTreeAttributes>;

export type TournamentTreeDocument = HydratedDocument<TournamentTreeAttributes>;

const tournamentTreeSchema: Schema<
	TournamentTreeAttributes,
	TournamentTreeModel
> = new Schema({
	match: {
		type: Schema.Types.ObjectId,
		ref: 'Match',
	},
	leftChild: {
		type: Schema.Types.ObjectId,
		ref: 'TournamentTree',
	},
	rightChild: {
		type: Schema.Types.ObjectId,
		ref: 'TournamentTree',
	},
});

const TournamentTree: TournamentTreeModel =
	models?.TournamentTree ||
	model<TournamentTreeAttributes, TournamentTreeModel>(
		'TournamentTree',
		tournamentTreeSchema,
	);
export default TournamentTree;
