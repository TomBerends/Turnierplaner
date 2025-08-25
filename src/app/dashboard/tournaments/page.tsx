'use client';

import { DataTable } from './data-table';
import { columns } from './columns';
import { useGetTournaments } from '@/features/tournaments/api/use-get-tournaments';

export default function TournamentsPage() {
	const { data: tournaments } = useGetTournaments();

	return (
		<div className="container mx-auto py-10">
			<DataTable
				columns={columns}
				data={tournaments?.adminTournaments || []}
			/>
		</div>
	);
}
