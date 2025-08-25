import { useQuery } from '@tanstack/react-query';
import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';

type ResponseType = InferResponseType<typeof client.api.stats.$get>;

export const GetStats = {
	queryKey: ['stats'],
	queryFn: async () => {
		const response = await client.api.stats.$get();
		return await response.json();
	},
};

export const useGetStats = () => {
	return useQuery<ResponseType>(GetStats);
};
