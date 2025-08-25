import { makeRouter } from '@/lib/hono-router';
import routes from './routes';
import handlers from './handlers';

const router = makeRouter()
	.basePath('/requests')
	.openapi(routes.listRequests, handlers.listRequests);

export default router;
