import { ReactNode } from 'react';
import React from 'react';
import { TournamentContextProvider } from '@/app/tournament/[tournamentID]/(view)/tournament-context';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Buttons } from '@/app/tournament/[tournamentID]/(view)/buttons';
import { Separator } from '@/components/ui/separator';
import { PrefetchQuery } from '@/lib/prefetch-query';
import { getSessionToken } from '@/features/auth/server/actions';
import { makeQueryOptions as makeTournamentQueryOptions } from '@/features/tournament/api/get-tournament';
import { makeQueryOptions as makeTournamentStatusQueryOptions } from '@/features/tournament/api/get-tournament-status';
import { TournamentHeader } from '@/app/tournament/[tournamentID]/(view)/tournament-header';
import { WinnerPopup } from './winner-popup';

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
	const { tournamentID } = await params;

	return (
		<PrefetchQuery
			queries={[
				makeTournamentQueryOptions({ tournamentID }),
				makeTournamentStatusQueryOptions({ tournamentID }),
			]}
		>
			<TournamentContextProvider tournamentID={tournamentID}>
				<div className="absolute">{modal}</div>
				<WinnerPopup tournamentID={tournamentID} />
				<TournamentHeader />
				<div className="flex justify-between max-md:flex-col">
					<div className="flex-1 space-y-4">
						<ScrollArea className="max-w-screen max-h-screen lg:max-w-[80vw] lg:max-h-[80vh] w-full h-full">
							<div className="w-[1000px] lg:w-[1300px]">
								{tree}
							</div>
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
		</PrefetchQuery>
	);
}
