import { makeRouter } from '@/lib/hono-router';
import routes from './routes';
import handlers from './handlers';

const router = makeRouter()
	.basePath('/auth')
	.openapi(routes.getSession, handlers.getSession)
	.openapi(routes.getUser, handlers.getUser)
	.openapi(routes.register, handlers.register)
	.openapi(routes.login, handlers.login)
	.openapi(routes.logout, handlers.logout);

export default router;
