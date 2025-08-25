import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getQueryClient } from '@/lib/query-client';

type ResponseType = InferResponseType<typeof client.api.tournament.$post>;
type RequestType = InferRequestType<typeof client.api.tournament.$post>;

export function useCreateTournament() {
	const queryClient = getQueryClient();
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament.$post({
				json,
			});
			return await response.json();
		},
		onSuccess: async (response) => {
			await queryClient.invalidateQueries({
				queryKey: ['tournaments'],
			});
			const { id } = response;
			if (id) {
				router.push(`/tournament/${id}`);
			}
		},
	});
}
