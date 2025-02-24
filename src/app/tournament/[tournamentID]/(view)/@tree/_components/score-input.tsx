'use client';

import { ScoreInputForm } from '@/features/match/components/score-input-form';
import { useTournamentStatus } from '@/features/tournament/api/use-tournament-status';

export function ScoreInput({
	node,
	tournamentID,
}: {
	node: { wonSetsA: number; wonSetsB: number };
	sessionToken: string | null;
	tournamentID: string;
}) {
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

	const { data: status } = useTournamentStatus(tournamentID);

	if (matchOver || (status && !status.isLocked)) {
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
