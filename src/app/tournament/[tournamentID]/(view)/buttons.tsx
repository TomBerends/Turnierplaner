'use client';

import { RegisterButton } from './register-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LockTournamentButton } from './lock-tournament-button';
import { useGetTournamentStatus } from '@/features/tournament/api/get-tournament-status';
import { ToPDFButton } from './to-pdf-button';
import { useTournamentContext } from './tournament-context';

export function Buttons({
	sessionToken,
	tournamentID,
}: {
	sessionToken: string | null;
	tournamentID: string;
}) {
	const { data: status } = useGetTournamentStatus({
		param: { tournamentID },
	});
	const tournamentContext = useTournamentContext();
	const role = tournamentContext?.role;

	return (
		<div className="max-sm:grid max-sm:grid-cols-2 max-sm:grid-rows-2 max-sm:gap-4 p-4 sm:flex justify-center space-x-2">
			<Button asChild>
				<Link href={`/tournament/${tournamentID}/qr`}>
					QR-Code anzeigen
				</Link>
			</Button>
			<ToPDFButton>Als PDF exportieren</ToPDFButton>
			{status && !status.isLocked && (
				<>
					<RegisterButton
						sessionToken={sessionToken}
						tournamentID={tournamentID}
					/>
					{role === 'admin' && (
						<LockTournamentButton
							tournamentID={tournamentID}
						></LockTournamentButton>
					)}
				</>
			)}
		</div>
	);
}
