import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

type ResponseType = InferResponseType<
	typeof client.api.tournament.registration.$post
>;
type RequestType = InferRequestType<
	typeof client.api.tournament.registration.$post
>;

export function useRegisterForTournament() {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament.registration.$post({
				json,
			});
			return await response.json();
		},
		onSuccess: async (response) => {
			if (response.success) {
				router.back();
				await queryClient.invalidateQueries({ queryKey: ['tree'] });
			}
		},
	});
}
