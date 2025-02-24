'use client';

import { useLockTournament } from '@/features/tournament/api/use-lock-tournament';
import { Button } from 'react-day-picker';

export function LockTournamentButton({
	tournamentID,
}: {
	tournamentID: string;
}) {
	const { mutate: lockTournament } = useLockTournament();
	return (
		<Button
			onClick={() => {
				lockTournament({ param: { tournamentID } });
			}}
		>
			Turnier starten
		</Button>
	);
}
