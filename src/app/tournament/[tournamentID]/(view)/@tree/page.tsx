import { Middle } from './middle';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { GetTournamentTreeQueryOptions } from '@/features/tournament/api/use-get-tournament-tree';
import { getQueryClient } from '@/lib/query-client';

export default async function TournamentTreeView({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery(
		GetTournamentTreeQueryOptions(tournamentID),
	);

	const dehydratedState = dehydrate(queryClient);

	return (
		<HydrationBoundary state={dehydratedState}>
			<Middle tournamentID={tournamentID} />
		</HydrationBoundary>
	);
}
