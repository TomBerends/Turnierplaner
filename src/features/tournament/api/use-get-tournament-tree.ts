import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/rpc';

export const GetTournamentTreeQueryOptions = (tournamentID: string) => {
	return {
		queryKey: ['tree'],
		queryFn: async () => {
			const response = await client.api.tournament[
				':tournamentID'
			].tree.$get({ param: { tournamentID } });

			if (!response.ok) {
				return null;
			}

			return await response.json();
		},
	};
};

export const useGetTournamentTree = (tournamentID: string) => {
	return useQuery(GetTournamentTreeQueryOptions(tournamentID));
};
