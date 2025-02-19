import { TournamentForm } from '@/features/tournament/components/tournament-form';
import { getSessionToken } from '@/features/auth/actions';
import { redirect } from 'next/navigation';

export default async function TournamentCreationPage() {
	const session = await getSessionToken();
	if (!session) {
		redirect('/sign-in');
	}

	return (
		<div className="h-screen flex justify-center items-center">
			<TournamentForm />
		</div>
	);
}
