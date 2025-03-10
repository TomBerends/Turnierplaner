import { getUser } from '@/features/auth/server/actions';
import { MasensPieChart } from './_charts/piechart';
import { BarCharts } from './_charts/barchart';
import { redirect } from 'next/navigation';
import { UserDocument } from '@/models/user';
import {
	AddedPlayers,
	NumberOfTournaments,
	RegisteredPlayers,
} from './_charts/forms';
import { CustomBarChart } from './_charts/custombarchart';

export default async function OverviewPage() {
	const user: UserDocument | null = await getUser();
	if (!user) {
		redirect('/sign-in');
	}
	return (
		<div className="grid grid-cols-3 mt-4 gap-4">
			<RegisteredPlayers />
			<NumberOfTournaments />
			<AddedPlayers />
			<MasensPieChart />
			<BarCharts />
			<CustomBarChart />
		</div>
	);
}
