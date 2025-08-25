import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';

const endpoint =
	client.api.tournament[':tournamentID'].request[':requestID'].accept.$post;

type ResponseType = InferResponseType<typeof endpoint>;

export function useAcceptTournamentRequest({
	tournamentID,
}: {
	tournamentID: string;
}) {
	const queryClient = getQueryClient();

	return useMutation<ResponseType, Error, { requestID: string }>({
		mutationFn: async ({ requestID }: { requestID: string }) => {
			const response = await endpoint({
				param: {
					tournamentID,
					requestID,
				},
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({
				queryKey: ['tournament', 'requests'],
			});
			await queryClient.invalidateQueries({
				queryKey: ['requests'],
			});
		},
	});
}
