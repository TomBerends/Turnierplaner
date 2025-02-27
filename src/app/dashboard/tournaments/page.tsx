import { DataTable } from './data-table';
import { getTournaments } from '@/features/tournaments/server/actions';
import { columns } from './columns';
import { getUser } from '@/features/auth/server/actions';
import { UserDocument } from '@/models/user';
import { redirect } from 'next/navigation';

export default async function TournamentsPage() {
	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in');
	}
	const { adminTournaments: tournaments } = await getTournaments(user);
	const data = tournaments.map((tournament) => tournament.toDTO());

	return (
		<div className="container mx-auto py-10">
			<DataTable columns={columns} data={data} />
		</div>
	);
}
