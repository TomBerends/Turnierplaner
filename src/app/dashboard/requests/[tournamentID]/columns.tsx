'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ParticipantDTO } from '@/models/participant';
import { Check, X } from 'lucide-react';
import { useAcceptTournamentRequest } from '@/features/tournament/api/use-accept-tournament-request';
import { useRejectTournamentRequest } from '@/features/tournament/api/use-reject-tournament-request';

export const useColumns = ({
	tournamentID,
}: {
	tournamentID: string;
}): { columns: ColumnDef<ParticipantDTO>[] } => {
	const { mutate: acceptRequest } = useAcceptTournamentRequest({
		tournamentID,
	});
	const { mutate: rejectRequest } = useRejectTournamentRequest({
		tournamentID,
	});

	return {
		columns: [
			{
				id: 'participantName',
				accessorFn: (participant) =>
					participant.user?.username || participant.data?.name,
				header: () => <div className="text-[1rem]">Spielername</div>,
			},
			{
				id: 'lk',
				accessorFn: (participant) =>
					participant.user?.lk || participant.data?.lk,
				header: () => (
					<div className="text-[1rem]">Leistungsklasse</div>
				),
			},
			{
				id: 'actions',
				cell: ({ row }) => {
					const participant = row.original;

					return (
						<div className="flex">
							<Check
								className="text-primary"
								onClick={() =>
									acceptRequest({
										requestID: participant.id,
									})
								}
							/>
							<X
								className="text-destructive"
								onClick={() =>
									rejectRequest({
										requestID: participant.id,
									})
								}
							/>
						</div>
					);
				},
			},
		],
	};
};
