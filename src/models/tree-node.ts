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
import { z } from 'zod';
import zodObjectId from '@/lib/zod-object-id';

export const treeNodeAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	tree: z.instanceof(Types.ObjectId),
	treeIdx: z.number().int().min(1),
	match: z.instanceof(Types.ObjectId).optional(),
	participant: z.instanceof(Types.ObjectId).optional(),
});

export type TreeNodeAttributes = z.infer<typeof treeNodeAttributesSchema>;

export const treeNodeDTOSchema = treeNodeAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
		tree: zodObjectId,
		match: zodObjectId.optional(),
		participant: zodObjectId.optional(),
	});

export type TreeNodeDTO = z.infer<typeof treeNodeDTOSchema>;

type TreeNodeModel = Model<TreeNodeAttributes, {}, TreeNodeMethods>;

export interface TreeNodeMethods {
	getWinner: () => Promise<Types.ObjectId | undefined>;
	toDTO: () => TreeNodeDTO;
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

treeNodeSchema.method('toDTO', function (this: TreeNodeDocument): TreeNodeDTO {
	return {
		id: this._id.toString(),
		tree: this.tree.toString(),
		treeIdx: this.treeIdx,
		match: this.match?.toString(),
		participant: this.participant?.toString(),
	};
});

const TreeNode: TreeNodeModel =
	models?.TreeNode ||
	model<TreeNodeAttributes, TreeNodeModel>('TreeNode', treeNodeSchema);
export default TreeNode;
