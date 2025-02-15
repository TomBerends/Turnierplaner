import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';

type ResponseType = InferResponseType<(typeof client.api.tournament)['$post']>;
type RequestType = InferRequestType<(typeof client.api.tournament)['$post']>;

export function UseTournament() {
	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament['$post']({
				json,
			});
			return await response.json();
		},
	});
}
