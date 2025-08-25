import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { TournamentRegistrationForm } from '@/features/tournament/components/tournament-registration-form';
import Link from 'next/link';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	return (
		<Card className="w-[700px] mx-auto mt-10">
			<CardHeader>
				<CardTitle>Zum Turnier anmelden</CardTitle>
				<CardDescription>
					<span className="text-black">
						Melde Dich auf unserer Website an.
					</span>
					<div className="flex gap-4 mt-4">
						<Button asChild className="w-1/2">
							<Link href="/sign-in">Login</Link>
						</Button>
						<Button asChild className="w-1/2">
							<Link href="/sign-up">Registrieren</Link>
						</Button>
					</div>
					<Separator className="my-4" />
				</CardDescription>
			</CardHeader>
			<CardContent>
				<TournamentRegistrationForm tournamentID={tournamentID} />
			</CardContent>
		</Card>
	);
}
