import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

interface ITournamentTree {
	match?: Types.ObjectId;
	leftChild?: Types.ObjectId;
	rightChild?: Types.ObjectId;
}

type TournamentTreeModel = Model<ITournamentTree>;

export type TournamentTreeDocument = HydratedDocument<ITournamentTree>;

const tournamentTreeSchema: Schema<ITournamentTree, TournamentTreeModel> =
	new Schema({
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
	models.TournamentTree ||
	model<ITournamentTree, TournamentTreeModel>(
		'TournamentTree',
		tournamentTreeSchema,
	);
export default TournamentTree;
