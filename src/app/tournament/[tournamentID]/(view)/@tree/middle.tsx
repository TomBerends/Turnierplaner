'use client';

import { useGetTournamentTree } from '@/features/tournament/api/use-get-tournament-tree';
import { TreeView } from '@/app/tournament/[tournamentID]/(view)/@tree/tree-view';

export function Middle({ tournamentID }: { tournamentID: string }) {
	const { isPending, isError, data, error } =
		useGetTournamentTree(tournamentID);

	if (isPending) {
		return <p>Lädt</p>;
	}

	if (isError) {
		return <p>Fehler: {error.message}</p>;
	}

	return <TreeView tree={data} />;
}
