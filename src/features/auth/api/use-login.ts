import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';

const apiEndpoint = client.api.auth.login.$post;

type ResponseType = InferResponseType<typeof apiEndpoint>;
type RequestType = InferRequestType<typeof apiEndpoint>;

export function useLogin() {
	const queryClient = getQueryClient();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await apiEndpoint({ json });
			return await response.json();
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ['session'] });
		},
	});
}
