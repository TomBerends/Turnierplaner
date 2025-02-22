import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';

export interface TreeAttributes {
	nodes: (Types.ObjectId | null)[];
	occupiedHeight: number;
}

type TreeModel = Model<TreeAttributes>;

export type TreeDocument = HydratedDocument<TreeAttributes>;

const treeSchema: Schema<TreeAttributes, TreeModel> = new Schema({
	nodes: {
		type: [Schema.Types.ObjectId],
		ref: 'TreeNode',
		required: true,
		default: [],
	},
	occupiedHeight: {
		type: Number,
		required: true,
		default: 0,
	},
});

const Tree: TreeModel =
	models?.Tree || model<TreeAttributes, TreeModel>('Tree', treeSchema);
export default Tree;
