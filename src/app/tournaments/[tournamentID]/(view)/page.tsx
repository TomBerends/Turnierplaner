import { dbConnection } from '@/lib/db-connection';
import Tournament, { TournamentDocument } from '@/models/tournament';
import { RegisterButton } from './register-button';
import { getSessionToken } from '@/features/auth/actions';

export default async function Page({
	params,
}: {
	params: Promise<{ tournamentID: string }>;
}) {
	const sessionToken = await getSessionToken();
	const tournamentID = (await params).tournamentID;
	await dbConnection();
	const tournament: TournamentDocument | null = await Tournament.findById({
		_id: tournamentID,
	});

	return (
		<div>
			<div>Turniername: {tournament?.name}</div>
			<RegisterButton
				sessionToken={sessionToken}
				tournamentID={tournamentID}
			/>
		</div>
	);
}
