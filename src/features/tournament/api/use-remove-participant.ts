import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';

const endpoint =
	client.api.tournament[':tournamentID'].participant[':participantID']
		.$delete;

type ResponseType = InferResponseType<typeof endpoint>;

export function useRemoveParticipant({
	tournamentID,
	participantID,
}: {
	tournamentID: string;
	participantID: string;
}) {
	const queryClient = getQueryClient();

	return useMutation<ResponseType>({
		mutationFn: async () => {
			const response = await endpoint({
				param: {
					tournamentID,
					participantID,
				},
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({
				queryKey: ['participants'],
			});
			await queryClient.invalidateQueries({
				queryKey: ['tournament', { tournamentID }],
			});
		},
	});
}
