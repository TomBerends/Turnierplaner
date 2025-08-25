import { makeRouter } from '@/lib/hono-router';
import routes from './routes';
import handlers from './handlers';

const router = makeRouter()
	.basePath('/tournament')
	.openapi(routes.createTournament, handlers.createTournament)
	.openapi(routes.getTournament, handlers.getTournament)
	.openapi(
		routes.getTournamentParticipants,
		handlers.getTournamentParticipants,
	)
	.openapi(routes.getTournamentRequests, handlers.getTournamentRequests)
	.openapi(routes.acceptTournamentRequest, handlers.acceptTournamentRequest)
	.openapi(routes.rejectTournamentRequest, handlers.rejectTournamentRequest)
	.openapi(routes.getTournamentTree, handlers.getTournamentTree)
	.openapi(routes.registerForTournament, handlers.registerForTournament)
	.openapi(routes.removeParticipant, handlers.removeParticipant)
	.openapi(routes.startTournament, handlers.startTournament)
	.openapi(routes.getTournamentStatus, handlers.getTournamentStatus)
	.openapi(routes.deleteTournament, handlers.deleteTournament);

export default router;
