import { useQuery } from '@tanstack/react-query';
import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';

type ResponseType = InferResponseType<typeof client.api.requests.$get>;

export const useGetRequests = () => {
	return useQuery<ResponseType>({
		queryKey: ['requests'],
		queryFn: async () => {
			const response = await client.api.requests.$get();
			return await response.json();
		},
	});
};
