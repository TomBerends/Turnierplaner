import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';

const endpoint = client.api.tournament[':tournamentID'].$delete;

type ResponseType = InferResponseType<typeof endpoint>;

export function useDeleteTournament({
	tournamentID,
}: {
	tournamentID: string;
}) {
	const queryClient = getQueryClient();

	return useMutation<ResponseType>({
		mutationFn: async () => {
			const response = await endpoint({
				param: {
					tournamentID,
				},
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({
				queryKey: ['tournaments'],
			});
			await queryClient.invalidateQueries({
				queryKey: ['tournament', { tournamentID }],
			});
		},
	});
}
