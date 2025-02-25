import { Middle } from '@/app/tournament/[tournamentID]/(view)/@participants/middle';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return <Middle tournamentID={tournamentID} />;
}
