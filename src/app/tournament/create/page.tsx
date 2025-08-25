import { TournamentForm } from '@/features/tournament/components/tournament-form';
import { getSessionToken } from '@/features/auth/server/actions';
import { redirect } from 'next/navigation';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';

export default async function TournamentCreationPage() {
	const session = await getSessionToken();
	if (!session) {
		redirect('/sign-in');
	}

	return (
		<div className="flex justify-center items-center">
			<Card className="w-[700px] mx-auto mt-10">
				<CardHeader>
					<CardTitle>Turnier erstellen</CardTitle>
					<CardDescription>
						Fülle das Formular aus, um dein Turnier zu erstellen.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<TournamentForm />
				</CardContent>
			</Card>
		</div>
	);
}
