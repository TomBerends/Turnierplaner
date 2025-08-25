import { Middle } from './middle';
import { PrefetchQuery } from '@/lib/prefetch-query';
import { makeQueryOptions as makeTournamentParticipantsQueryOptions } from '@/features/tournament/api/get-tournament-participants';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<PrefetchQuery
			queries={makeTournamentParticipantsQueryOptions({ tournamentID })}
		>
			<Middle tournamentID={tournamentID} />
		</PrefetchQuery>
	);
}
