import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { dbConnection } from '@/lib/db-connection';
import Match from '@/models/match';

export interface TreeNodeAttributes {
	tree: Types.ObjectId;
	treeIdx: number; // tree index start at 1
	match?: Types.ObjectId;
	participant?: Types.ObjectId;
}

type TreeNodeModel = Model<TreeNodeAttributes, {}, TreeNodeMethods>;

export interface TreeNodeMethods {
	getWinner: () => Promise<Types.ObjectId | undefined>;
}

export type TreeNodeDocument = HydratedDocument<
	TreeNodeAttributes & TreeNodeMethods
>;

const treeNodeSchema: Schema<
	TreeNodeAttributes,
	TreeNodeModel,
	TreeNodeMethods
> = new Schema({
	tree: {
		type: Schema.Types.ObjectId,
		ref: 'Tree',
		required: true,
	},
	treeIdx: {
		type: Number,
		required: true,
	},
	match: {
		type: Schema.Types.ObjectId,
		ref: 'Match',
	},
	participant: {
		type: Schema.Types.ObjectId,
		ref: 'Participant',
	},
});

treeNodeSchema.method('getWinner', async function (this: TreeNodeDocument) {
	if (this.participant) {
		return this.participant;
	} else if (this.match) {
		await dbConnection();
		return (await Match.findById(this.match))?.winner;
	}
	return undefined;
});

const TreeNode: TreeNodeModel =
	models?.TreeNode ||
	model<TreeNodeAttributes, TreeNodeModel>('TreeNode', treeNodeSchema);
export default TreeNode;
