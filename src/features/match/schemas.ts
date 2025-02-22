import { z } from 'zod';

export const patchMatchSchema = z.object({
	wonSetsA: z.number().min(0).max(2),
	wonSetsB: z.number().min(0).max(2),
});
