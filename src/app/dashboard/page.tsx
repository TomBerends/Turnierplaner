import { redirect } from 'next/navigation';

export default function DashboardPage() {
	const tournaments: string[] = ['67ae967626ea3f4414db81d9'];

	if (tournaments.length === 0) {
		redirect('/dashboard/create');
	} else {
		redirect(`/dashboard/${tournaments[0]}`);
	}
}
