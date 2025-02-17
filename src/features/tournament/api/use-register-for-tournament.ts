import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';

type ResponseType = InferResponseType<
	typeof client.api.tournament.registration.$post
>;
type RequestType = InferRequestType<
	typeof client.api.tournament.registration.$post
>;

export function useRegisterForTournament() {
	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament.registration.$post({
				json,
			});
			return await response.json();
		},
	});
}
