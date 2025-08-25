import {
	Schema,
	Model,
	models,
	model,
	Types,
	HydratedDocument,
} from 'mongoose';
import { z } from 'zod';
import zodObjectId from '@/lib/zod-object-id';

export const treeAttributesSchema = z.object({
	_id: z.instanceof(Types.ObjectId),
	nodes: z.array(z.instanceof(Types.ObjectId).nullable()),
	occupiedHeight: z.number().int(),
});

export type TreeAttributes = z.infer<typeof treeAttributesSchema>;

export const treeDTOSchema = treeAttributesSchema
	.omit({
		_id: true,
	})
	.extend({
		id: zodObjectId,
		nodes: z.array(zodObjectId.nullable()),
	});

export type TreeDTO = z.infer<typeof treeDTOSchema>;

type TreeModel = Model<TreeAttributes, {}, TreeMethods>;

interface TreeMethods {
	toDTO: () => TreeDTO;
}

export type TreeDocument = HydratedDocument<TreeAttributes, TreeMethods>;

const treeSchema: Schema<TreeAttributes, TreeModel, TreeMethods> = new Schema({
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

treeSchema.method('toDTO', function (this: TreeDocument): TreeDTO {
	return {
		id: this._id.toString(),
		nodes: this.nodes.map((val) => val?.toString() || null),
		occupiedHeight: this.occupiedHeight,
	};
});

const Tree: TreeModel =
	models?.Tree || model<TreeAttributes, TreeModel>('Tree', treeSchema);
export default Tree;
