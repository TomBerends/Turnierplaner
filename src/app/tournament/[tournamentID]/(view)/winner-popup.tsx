'use client';

import { useGetTournament } from '@/features/tournament/api/get-tournament';

export function WinnerPopup({ tournamentID }: { tournamentID: string }) {
	const { data: tournament } = useGetTournament({ param: { tournamentID } });

	console.log('TOurnament', tournament);
	console.log('inner', tournament?.winner);
	if (!tournament || !tournament.winner) {
		return <></>;
	}

	return <p>{winner.toString()}</p>;
}
