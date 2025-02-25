import { ReactNode } from 'react';
import React from 'react';
import { TournamentContextProvider } from '@/app/tournament/[tournamentID]/(view)/tournament-context';
import { getSessionToken, getUser } from '@/features/auth/actions';
import Tournament from '@/models/tournament';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { RegisterButton } from '@/app/tournament/[tournamentID]/(view)/register-button';
import { ToPDFButton } from '@/app/tournament/[tournamentID]/(view)/to-pdf-button';
import { dbConnection } from '@/lib/db-connection';

export default async function Layout({
	params,
	modal,
	tree,
	participants,
}: {
	params: Promise<{ tournamentID: string }>;
	modal: ReactNode;
	tree: ReactNode;
	participants: ReactNode;
}) {
	const sessionToken = await getSessionToken();
	const tournamentID = (await params).tournamentID;
	await dbConnection();
	const user = await getUser();
	const tournament = await Tournament.findById(tournamentID);
	if (!tournament) {
		return <p>gibts nicht</p>;
	}
	const role =
		tournament && user && tournament.admins.includes(user._id)
			? 'admin'
			: 'participant';

	return (
		<TournamentContextProvider context={{ role }}>
			<div className="absolute">{modal}</div>
			<h1 className="font-bold text-xl">
				Turniername: {tournament?.name}
			</h1>
			<div className="flex justify-between max-md:flex-col">
				<div className="flex-1">
					<ScrollArea className="max-w-screen max-h-screen lg:max-w-[80vw] lg:max-h-[80vh] w-full h-full">
						<div className="w-[800px]">{tree}</div>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
					<div className="space-x-2">
						<Button asChild>
							<Link href={`/tournament/${tournamentID}/qr`}>
								QR-Code anzeigen
							</Link>
						</Button>
						<RegisterButton
							sessionToken={sessionToken}
							tournamentID={tournamentID}
						/>
						<ToPDFButton>Als PDF exportieren</ToPDFButton>
					</div>
				</div>
				<div className="flex-none">{participants}</div>
			</div>
		</TournamentContextProvider>
	);
}
