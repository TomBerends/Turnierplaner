import { z } from '@hono/zod-openapi';
import mongoose from 'mongoose';

export default z
	.string()
	.refine((val) => mongoose.Types.ObjectId.isValid(val), 'Ungültige ID!');
