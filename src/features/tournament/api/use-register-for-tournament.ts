import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getQueryClient } from '@/components/commons/query-provider';

type ResponseType = InferResponseType<
	typeof client.api.tournament.registration.$post
>;
type RequestType = InferRequestType<
	typeof client.api.tournament.registration.$post
>;

export function useRegisterForTournament() {
	const queryClient = getQueryClient();
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament.registration.$post({
				json,
			});
			return await response.json();
		},
		onSuccess: async (response) => {
			await queryClient.invalidateQueries({ queryKey: ['tree'] });
			await queryClient.invalidateQueries({ queryKey: ['participants'] });
			if (response.success) {
				router.back();
				await queryClient.invalidateQueries({ queryKey: ['tree'] });
			}
		},
	});
}
