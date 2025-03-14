import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getQueryClient } from '@/lib/query-client';
import { toast } from 'sonner';

type ResponseType = InferResponseType<
	(typeof client.api.tournament)[':tournamentID']['register']['$post']
>;
type RequestType = InferRequestType<
	(typeof client.api.tournament)[':tournamentID']['register']['$post']
>;

export function useRegisterForTournament({
	tournamentID,
}: {
	tournamentID: string;
}) {
	const queryClient = getQueryClient();
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType['json']>({
		mutationFn: async (json) => {
			const response = await client.api.tournament[':tournamentID'][
				'register'
			]['$post']({
				param: {
					tournamentID,
				},
				json,
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({
				queryKey: ['tournament', 'tree', { tournamentID }],
			});
			await queryClient.invalidateQueries({
				queryKey: ['tournament', 'participants', { tournamentID }],
			});
			router.back();
			toast.success('Erfolgreich zum Turnier angemeldet!');
		},
		onError: () => {
			toast.error('Anmelden zum Turnier fehlgeschlagen!');
		},
	});
}
