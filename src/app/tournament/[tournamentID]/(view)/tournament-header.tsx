'use client';

import { useTournamentContext } from '@/app/tournament/[tournamentID]/(view)/tournament-context';

export function TournamentHeader() {
	const tournamentContext = useTournamentContext();

	return (
		<div className="w-full mb-2 py-4 shadow-md">
			<h1 className="font-bold text-3xl text-center">
				{tournamentContext?.tournamentName}
			</h1>
		</div>
	);
}
