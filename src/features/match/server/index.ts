import { makeRouter } from '@/lib/hono-router';
import routes from './routes';
import handlers from './handlers';

const index = makeRouter()
	.basePath('/match')
	.openapi(routes.patchMatch, handlers.patchMatch);

export default index;
