import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/rpc';

export const useTournamentStatus = (tournamentID: string) => {
	return useQuery({
		queryKey: ['status'],
		queryFn: async () => {
			const response = await client.api.tournament[
				':tournamentID'
			].status.$get({ param: { tournamentID } });

			if (!response.ok) {
				return null;
			}

			const data = await response.json();
			return data;
		},
	});
};
