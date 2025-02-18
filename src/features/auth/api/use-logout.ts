import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type ResponseType = InferResponseType<typeof client.api.auth.logout.$post>;

export function useLogout() {
	const queryClient = useQueryClient();

	return useMutation<ResponseType, Error>({
		mutationFn: async () => {
			const response = await client.api.auth.logout.$post();
			return await response.json();
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ['session'] });
		},
	});
}
