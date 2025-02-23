import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/rpc';

export const useGetTournamentTree = (tournamentID: string) => {
	return useQuery({
		queryKey: ['tree'],
		queryFn: async () => {
			const response = await client.api.tournament[
				':tournamentID'
			].tree.$get({ param: { tournamentID } });

			if (!response.ok) {
				return null;
			}

			const { data } = await response.json();
			return data;
		},
	});
};
