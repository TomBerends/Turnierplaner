'use client';

import { createContext, MutableRefObject, ReactNode, useContext } from 'react';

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
	context,
}: {
	children: ReactNode;
	context: TournamentContextProperties;
}) {
	return (
		<TournamentContext.Provider value={context}>
			{children}
		</TournamentContext.Provider>
	);
}
