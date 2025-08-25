'use client';

import { useGetTournament } from '@/features/tournament/api/get-tournament';
import { Modal, ModalHeader, ModalTitle } from '@/components/commons/modal';

export function WinnerPopup({ tournamentID }: { tournamentID: string }) {
	const { data: tournament } = useGetTournament({ param: { tournamentID } });

	if (!tournament || !tournament.winner) {
		return <></>;
	}

	const winnerName =
		tournament.winner.data?.name || tournament.winner.user?.username;

	return (
		<Modal className="w-[250px] justify-items-center">
			<ModalHeader>
				<ModalTitle>Gewinner!</ModalTitle>
			</ModalHeader>
			<p>{winnerName} hat gewonnen!</p>
		</Modal>
	);
}
