'use client';

import { useLockTournament } from '@/features/tournament/api/use-start-tournament';
import { Button } from '@/components/ui/button';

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
