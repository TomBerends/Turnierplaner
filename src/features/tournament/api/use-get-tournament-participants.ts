import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/rpc';

export const GetParticipantsQuery = (tournamentID: string) => {
	return {
		queryKey: ['participants'],
		queryFn: async () => {
			const response = await client.api.tournament[
				':tournamentID'
			].participants.$get({ param: { tournamentID } });

			if (!response.ok) {
				return null;
			}

			return await response.json();
		},
	};
};
export const useGetTournamentParticipants = (tournamentID: string) => {
	return useQuery(GetParticipantsQuery(tournamentID));
};
