import { TournamentRegistrationForm } from '@/features/tournament/components/tournament-registration-form';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return <TournamentRegistrationForm tournamentID={tournamentID} />;
}
