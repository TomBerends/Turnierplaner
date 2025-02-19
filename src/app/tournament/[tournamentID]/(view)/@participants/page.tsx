import { columns } from './columns';
import { DataTable } from './data-table';
import { getParticipants } from '@/features/tournament/server/actions';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const { tournamentID } = await params;

	const participants = (await getParticipants(tournamentID)) || [];
	const data = participants.filter((value) => value != undefined);

	return (
		<div className="container mx-auto py-10 text-black">
			<DataTable columns={columns} data={data}></DataTable>
		</div>
	);
}
