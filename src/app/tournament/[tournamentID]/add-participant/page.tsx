import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddParticipantForm } from '@/features/tournament/components/add-participant-form';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<Card className="w-[700px] mx-auto mt-10">
			<CardHeader>
				<CardTitle>Teilnehmer anmelden</CardTitle>
			</CardHeader>
			<CardContent>
				<AddParticipantForm tournamentID={tournamentID} />
			</CardContent>
		</Card>
	);
}
