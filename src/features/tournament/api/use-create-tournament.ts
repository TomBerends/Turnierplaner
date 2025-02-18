import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

type ResponseType = InferResponseType<typeof client.api.tournament.$post>;
type RequestType = InferRequestType<typeof client.api.tournament.$post>;

export function useCreateTournament() {
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament.$post({
				json,
			});
			return await response.json();
		},
		onSuccess: (response) => {
			if (response.success) {
				const { _id: tournamentID } = response.data;
				router.push(`/tournaments/${tournamentID}`);
			}
		},
	});
}
