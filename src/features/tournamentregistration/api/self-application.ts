import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';

type ResponseType = InferResponseType<
	(typeof client.api.tournamentregistration)['self-application']['$post']
>;
type RequestType = InferRequestType<
	(typeof client.api.tournamentregistration)['self-application']['$post']
>;

export function useSelfApplication() {
	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournamentregistration[
				'self-application'
			]['$post']({
				json,
			});
			return await response.json();
		},
	});
}
