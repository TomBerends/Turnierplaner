import { z } from '@hono/zod-openapi';
import { isValidObjectId } from 'mongoose';

export default z.string().refine(isValidObjectId, 'Ungültige ID!');
