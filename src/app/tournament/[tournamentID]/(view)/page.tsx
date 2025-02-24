import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { getSessionToken } from '@/features/auth/actions';
import { Buttons } from './buttons';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const sessionToken = await getSessionToken();
	const { tournamentID } = await params;
	await dbConnection();

	const tournament: TournamentDocument | null = await Tournament.findById({
		_id: tournamentID,
	});

	if (!tournament) {
		return <div>Turnier nicht gefunden!</div>;
	}

	return (
		<div className="flex justify-between">
			<h1 className="font-bold text-xl">
				Turniername: {tournament.name}
			</h1>
			<Buttons
				tournamentID={tournamentID}
				sessionToken={sessionToken}
			></Buttons>
		</div>
	);
}
