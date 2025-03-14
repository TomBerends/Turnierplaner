import { getUser } from '@/features/auth/server/actions';
import { UserDocument } from '@/models/user';
import { redirect } from 'next/navigation';
import { listTournamentsWithRequests } from '@/features/requests/server/actions';
import { columns } from './columns';
import { DataTable } from './data-table';

export default async function RequestsPage() {
	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in');
	}
	const tournaments = await listTournamentsWithRequests(user._id);
	const data = await Promise.all(
		tournaments.map((tournament) => {
			return tournament.toDTO();
		}),
	);

	return (
		<div className="container mx-auto py-10">
			<DataTable columns={columns} data={data} />
		</div>
	);
}
