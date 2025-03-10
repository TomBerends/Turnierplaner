'use client';

import { createContext, MutableRefObject, ReactNode, useContext } from 'react';
import { useGetTournament } from '@/features/tournament/api/get-tournament';
import { useGetSession } from '@/features/auth/api/get-session';

interface TournamentContextProperties {
	tournamentID: string;
	role: 'admin' | 'participant';
	treeRef?: MutableRefObject<HTMLDivElement | null> | undefined;
}

export const TournamentContext =
	createContext<TournamentContextProperties | null>(null);

export function useTournamentContext() {
	return useContext(TournamentContext);
}

export function TournamentContextProvider({
	children,
	tournamentID,
}: {
	children: ReactNode;
	tournamentID: string;
}) {
	const { data: session, error } = useGetSession();
	console.log(error);
	const { data: tournament } = useGetTournament({ param: { tournamentID } });
	const role =
		session && tournament && tournament.admins.includes(session.user)
			? 'admin'
			: 'participant';

	return (
		<TournamentContext.Provider value={{ tournamentID, role }}>
			{children}
		</TournamentContext.Provider>
	);
}
