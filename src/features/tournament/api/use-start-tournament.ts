import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation, useQueryClient } from '@tanstack/react-query';

type ResponseType = InferResponseType<
	(typeof client.api.tournament)[':tournamentID']['start']['$post']
>;
type RequestType = InferRequestType<
	(typeof client.api.tournament)[':tournamentID']['start']['$post']
>;

export function useLockTournament() {
	const queryClient = useQueryClient();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ param }) => {
			const response = await client.api.tournament[':tournamentID'][
				'start'
			]['$post']({
				param,
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({
				queryKey: ['tournament', 'tree'],
			});
			await queryClient.invalidateQueries({
				queryKey: ['tournament', 'status'],
			});
		},
	});
}
