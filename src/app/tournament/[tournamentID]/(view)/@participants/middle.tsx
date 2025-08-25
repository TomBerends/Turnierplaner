'use client';

import { useGetTournamentParticipants } from '@/features/tournament/api/get-tournament-participants';
import { DataTable } from './data-table';
import { columns } from './columns';

export function Middle({ tournamentID }: { tournamentID: string }) {
	const { isPending, isError, data, error } = useGetTournamentParticipants({
		param: { tournamentID },
	});

	if (isError) {
		return <p>Fehler: {error.message}</p>;
	}

	if (!data || isPending) {
		return <p>Lädt</p>;
	}

	const participants = (data || []).filter((value) => value != undefined);

	return (
		<div className="flex py-10 text-black justify-between">
			<DataTable
				columns={columns({ tournamentID })}
				data={participants}
				tournamentID={tournamentID}
			></DataTable>
		</div>
	);
}
