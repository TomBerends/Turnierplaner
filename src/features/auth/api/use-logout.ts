import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';

type ResponseType = InferResponseType<typeof client.api.auth.logout.$post>;

export function useLogout() {
	const queryClient = getQueryClient();

	return useMutation<ResponseType, Error>({
		mutationFn: async () => {
			const response = await client.api.auth.logout.$post({});
			return await response.json();
		},
		onSuccess: async ({}) => {
			console.log('logout succeeded');
			await queryClient.invalidateQueries({ queryKey: ['session'] });
		},
	});
}
