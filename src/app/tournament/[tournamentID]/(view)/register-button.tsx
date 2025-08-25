'use client';
import { Button } from '@/components/ui/button';
import { useRegisterForTournament } from '@/features/tournament/api/use-register-for-tournament';

import Link from 'next/link';

export function RegisterButton({
	sessionToken,
	tournamentID,
}: {
	sessionToken: string | null;
	tournamentID: string;
}) {
	const { mutate: registerForTournament } = useRegisterForTournament({
		tournamentID,
	});

	if (sessionToken) {
		return (
			<Button
				onClick={() => {
					registerForTournament({});
				}}
			>
				Anmelden
			</Button>
		);
	} else {
		return (
			<Button asChild>
				<Link href={`/tournament/${tournamentID}/register`}>
					Anmelden
				</Link>
			</Button>
		);
	}
}
