import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { RegisterButton } from './register-button';
import { getSessionToken } from '@/features/auth/actions';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ToPDFButton } from '@/app/tournament/[tournamentID]/(view)/to-pdf-button';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const sessionToken = await getSessionToken();
	const tournamentID = (await params).tournamentID;
	await dbConnection();
	const tournament: TournamentDocument | null = await Tournament.findById({
		_id: tournamentID,
	});

	return (
		<div className="flex justify-between">
			<h1 className="font-bold text-xl">
				Turniername: {tournament?.name}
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
				<ToPDFButton>Als PDF exportieren</ToPDFButton>
			</div>
		</div>
	);
}
