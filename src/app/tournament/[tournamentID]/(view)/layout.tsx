import { ReactNode } from 'react';
import React from 'react';
import { TournamentContextProvider } from '@/app/tournament/[tournamentID]/(view)/tournament-context';
import { getSessionToken, getUser } from '@/features/auth/server/actions';
import Tournament from '@/models/tournament';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { dbConnection } from '@/lib/db-connection';
import { Buttons } from '@/app/tournament/[tournamentID]/(view)/buttons';
import { Separator } from '@/components/ui/separator';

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
		<TournamentContextProvider context={{ tournamentID, role }}>
			<div className="absolute">{modal}</div>
			<div className="w-full mb-2 py-4 shadow-md">
				<h1 className="font-bold text-3xl text-center">
					{tournament?.name}
				</h1>
			</div>
			<div className="flex justify-between max-md:flex-col">
				<div className="flex-1 space-y-4">
					<ScrollArea className="max-w-screen max-h-screen lg:max-w-[80vw] lg:max-h-[80vh] w-full h-full">
						<div className="w-[1000px] lg:w-[1300px]">{tree}</div>
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
					<Separator />
					<Buttons
						sessionToken={sessionToken}
						tournamentID={tournamentID}
					/>
				</div>
				<div className="flex-none">{participants}</div>
			</div>
		</TournamentContextProvider>
	);
}
