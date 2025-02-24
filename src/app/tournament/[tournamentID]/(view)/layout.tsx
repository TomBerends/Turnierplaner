import { ReactNode } from 'react';
import React from 'react';
import { TournamentContextProvider } from '@/app/tournament/[tournamentID]/(view)/tournament-context';
import { getUser } from '@/features/auth/actions';
import Tournament from '@/models/tournament';

export default async function Layout({
	params,
	children,
	modal,
	tree,
	participants,
}: {
	params: Promise<{ tournamentID: string }>;
	children: ReactNode;
	modal: ReactNode;
	tree: ReactNode;
	participants: ReactNode;
}) {
	const { tournamentID } = await params;
	const user = await getUser();
	const tournament = await Tournament.findById(tournamentID);
	const role =
		tournament && user && tournament.admins.includes(user._id)
			? 'admin'
			: 'participant';

	return (
		<TournamentContextProvider context={{ role }}>
			<div className="absolute">{modal}</div>
			<div className="flex justify-between">
				<div className="flex flex-col flex-initial">
					<div className="flex-initial">{tree}</div>

					<div className="flex-initial mx-4 mt-3">{children}</div>
				</div>
				{participants}
			</div>
		</TournamentContextProvider>
	);
}
