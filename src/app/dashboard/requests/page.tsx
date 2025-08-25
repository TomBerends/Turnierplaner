'use client';

import { columns } from './columns';
import { DataTable } from './data-table';
import { useGetRequests } from '@/features/requests/api/use-get-requests';

export default function RequestsPage() {
	const { data: tournamentsWithRequests } = useGetRequests();

	return (
		<div className="container mx-auto py-10">
			<DataTable columns={columns} data={tournamentsWithRequests || []} />
		</div>
	);
}
