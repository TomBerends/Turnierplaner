import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { Middle } from './middle';
import { GetParticipantsQueryOptions } from '@/features/tournament/api/use-get-tournament-participants';
import { getQueryClient } from '@/lib/query-client';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery(GetParticipantsQueryOptions(tournamentID));

	const dehydratedState = dehydrate(queryClient);

	return (
		<HydrationBoundary state={dehydratedState}>
			<Middle tournamentID={tournamentID} />
		</HydrationBoundary>
	);
}
