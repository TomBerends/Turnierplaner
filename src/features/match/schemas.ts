import { z } from 'zod';
import mongoose from 'mongoose';

export const patchMatchSchema = z.object({
	treeID: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val)),
	treeIdx: z.number().min(0).int(),
	wonSetsA: z.number().min(0).max(2).int(),
	wonSetsB: z.number().min(0).max(2).int(),
});
