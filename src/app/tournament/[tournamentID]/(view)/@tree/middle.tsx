'use client';

import { useGetTournamentTree } from '@/features/tournament/api/get-tournament-tree';
import { TreeView } from '@/app/tournament/[tournamentID]/(view)/@tree/_components/tree-view';
import { useRef } from 'react';
import { useTournamentContext } from '@/app/tournament/[tournamentID]/(view)/tournament-context';

export function Middle({ tournamentID }: { tournamentID: string }) {
	const {
		isPending,
		isError,
		data: tree,
		error,
	} = useGetTournamentTree({ param: { tournamentID } });
	const treeRef = useRef<HTMLDivElement | null>(null);
	const tournamentContext = useTournamentContext();
	if (tournamentContext) {
		tournamentContext.treeRef = treeRef;
	}

	if (isError) {
		return <p>Fehler: {error.message}</p>;
	}

	if (!tree || isPending) {
		return <p>Lädt</p>;
	}

	if (tree.nodes.length === 0) {
		return <p>Nichts da</p>;
	}

	return (
		<div ref={treeRef}>
			<TreeView tree={tree} />
		</div>
	);
}
