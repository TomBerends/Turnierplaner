'use client';

import { RegisterButton } from './register-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LockTournamentButton } from './lock-tournament-button';
import { useTournamentStatus } from '@/features/tournament/api/use-tournament-status';
import { ToPDFButton } from './to-pdf-button';

export function Buttons({
	sessionToken,
	tournamentID,
}: {
	sessionToken: string | null;
	tournamentID: string;
}) {
	const { data: status } = useTournamentStatus(tournamentID);
	return (
		<div className="flex justify-center space-x-2">
			<Button asChild>
				<Link href={`/tournament/${tournamentID}/qr`}>
					QR-Code anzeigen
				</Link>
			</Button>
			{status && !status.isLocked && (
				<>
					<RegisterButton
						sessionToken={sessionToken}
						tournamentID={tournamentID}
					/>
					<LockTournamentButton
						tournamentID={tournamentID}
					></LockTournamentButton>
				</>
			)}
			<ToPDFButton>Als PDF exportieren</ToPDFButton>
		</div>
	);
}
