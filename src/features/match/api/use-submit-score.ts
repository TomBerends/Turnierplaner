import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type ResponseType = InferResponseType<
	(typeof client.api.match)[':matchID']['$patch']
>;
type RequestType = InferRequestType<
	(typeof client.api.match)[':matchID']['$patch']
>;

export function useSubmitScore() {
	const queryClient = useQueryClient();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json, param }) => {
			const response = await client.api.match[':matchID']['$patch']({
				json,
				param,
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({
				queryKey: ['tournament'],
			});
		},
	});
}
