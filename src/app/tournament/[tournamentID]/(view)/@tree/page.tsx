import { Middle } from './middle';
import { PrefetchQuery } from '@/lib/prefetch-query';
import { makeQueryOptions as makeTournamentTreeQueryOptions } from '@/features/tournament/api/get-tournament-tree';

export default async function TournamentTreeView({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<PrefetchQuery
			queries={makeTournamentTreeQueryOptions({ tournamentID })}
		>
			<Middle tournamentID={tournamentID} />
		</PrefetchQuery>
	);
}
