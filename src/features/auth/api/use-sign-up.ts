import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';

type ResponseType = InferResponseType<
	(typeof client.api.auth)['sign-up']['$post']
>;
type RequestType = InferRequestType<
	(typeof client.api.auth)['sign-up']['$post']
>;

export function useSignUp() {
	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.auth['sign-up']['$post']({
				json,
			});
			return await response.json();
		},
	});
}
