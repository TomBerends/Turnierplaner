import { makeRouter } from '@/lib/hono-router';
import routes from './routes';
import handlers from './handlers';

const router = makeRouter()
	.basePath('/tournaments')
	.openapi(routes.listTournaments, handlers.listTournaments);

export default router;
