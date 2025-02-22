import { Middle } from '@/app/tournament/[tournamentID]/(view)/@tree/middle';

export default async function TournamentTreeView({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return <Middle tournamentID={tournamentID} />;
}
