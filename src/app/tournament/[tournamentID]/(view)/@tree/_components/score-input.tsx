'use client';

import { ScoreInputForm } from '@/features/match/components/score-input-form';
import { useTournamentContext } from '@/app/tournament/[tournamentID]/(view)/tournament-context';
import { useGetTournamentStatus } from '@/features/tournament/api/get-tournament-status';

// @ts-expect-error asdkjands
export function ScoreInput({ node }) {
	const tournamentContext = useTournamentContext();
	const role = tournamentContext?.role;
	const tournamentID = tournamentContext?.tournamentID || '';

	const matchOver = node.wonSetsA >= 2 || node.wonSetsB >= 2;
	const setsATextColor = matchOver
		? node.wonSetsA >= 2
			? 'text-green-600'
			: 'text-red-500'
		: '';
	const setsBTextColor = matchOver
		? node.wonSetsB >= 2
			? 'text-green-600'
			: 'text-red-500'
		: '';

	const { data: status } = useGetTournamentStatus({
		param: { tournamentID },
	});

	if (role !== 'admin' || matchOver || (status && !status.isLocked)) {
		return (
			<div className="space-x-1 flex items-center">
				<span
					className={`border border-gray-300 bg-black rounded p-1 text-center w-10 ${setsATextColor}`}
				>
					{node.wonSetsA}
				</span>
				<span className="font-bold">:</span>
				<span
					className={`border border-gray-300 bg-black rounded p-1 text-center w-10 ${setsBTextColor}`}
				>
					{node.wonSetsB}
				</span>
			</div>
		);
	}

	return <ScoreInputForm node={node} />;
}
