'use client';

import { DataTable } from './data-table';
import { useParams } from 'next/navigation';
import { useGetTournamentRequests } from '@/features/tournament/api/get-tournament-requests';
import { useColumns } from '@/app/dashboard/requests/[tournamentID]/columns';

export default function TournamentRequestsPage() {
	const { tournamentID } = useParams<{ tournamentID: string }>();
	const { data: tournamentRequests } = useGetTournamentRequests({
		param: { tournamentID },
	});
	const { columns } = useColumns({ tournamentID });

	return (
		<div className="container mx-auto py-10">
			<DataTable columns={columns} data={tournamentRequests || []} />
		</div>
	);
}
