import { useQuery } from '@tanstack/react-query';
import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';

type ResponseType = InferResponseType<typeof client.api.tournaments.$get>;

export const GetTournamentsQueryOptions = {
	queryKey: ['tournaments'],
	queryFn: async () => {
		const response = await client.api.tournaments.$get();
		return await response.json();
	},
};

export const useGetTournaments = () => {
	return useQuery<ResponseType>(GetTournamentsQueryOptions);
};
