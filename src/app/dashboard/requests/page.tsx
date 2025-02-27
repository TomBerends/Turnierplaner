import { getUser } from '@/features/auth/server/actions';
import { UserDocument } from '@/models/user';
import { redirect } from 'next/navigation';
import { getRequests } from '@/features/requests/server/actions';
import { columns } from '@/app/dashboard/requests/columns';
import { DataTable } from './data-table';

export default async function RequestsPage() {
	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in');
	}
	const { tournamentsWithRequests: tournaments } = await getRequests(user);
	const data = tournaments.map((tournament) => tournament.toDTO());

	return (
		<div className="container mx-auto py-10">
			<DataTable columns={columns} data={data} />
		</div>
	);
}
