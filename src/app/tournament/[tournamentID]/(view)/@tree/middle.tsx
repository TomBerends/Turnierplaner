'use client';

import { useGetTournamentTree } from '@/features/tournament/api/use-get-tournament-tree';
import { TreeView } from '@/app/tournament/[tournamentID]/(view)/@tree/_components/tree-view';

export function Middle({ tournamentID }: { tournamentID: string }) {
	const {
		isPending,
		isError,
		data: tree,
		error,
	} = useGetTournamentTree(tournamentID);

	if (isError) {
		return <p>Fehler: {error.message}</p>;
	}

	if (!tree || isPending) {
		return <p>Lädt</p>;
	}

	if (tree.nodes.length === 0) {
		return <p>Nichts da</p>;
	}

	return <TreeView tree={tree} />;
}
