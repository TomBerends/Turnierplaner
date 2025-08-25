import { makeRouter } from '@/lib/hono-router';
import routes from './routes';
import handlers from './handlers';

const router = makeRouter()
	.basePath('/stats')
	.openapi(routes.getStats, handlers.getStats);

export default router;
