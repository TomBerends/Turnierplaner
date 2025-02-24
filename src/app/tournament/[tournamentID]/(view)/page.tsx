import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { RegisterButton } from './register-button';
import { getSessionToken } from '@/features/auth/actions';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LockTournamentButton } from './lock-tournament-button';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const sessionToken = await getSessionToken();
	const { tournamentID } = await params;
	await dbConnection();

	const tournament: TournamentDocument | null = await Tournament.findById({
		_id: tournamentID,
	});

	if (!tournament) {
		return <div>Turnier nicht gefunden!</div>;
	}

	return (
		<div className="flex justify-between">
			<h1 className="font-bold text-xl">
				Turniername: {tournament.name}
			</h1>
			<div className="space-x-2">
				<Button asChild>
					<Link href={`/tournament/${tournamentID}/qr`}>
						QR-Code anzeigen
					</Link>
				</Button>
				<RegisterButton
					sessionToken={sessionToken}
					tournamentID={tournamentID}
				/>
				<LockTournamentButton
					tournamentID={tournamentID}
				></LockTournamentButton>
			</div>
		</div>
	);
}
