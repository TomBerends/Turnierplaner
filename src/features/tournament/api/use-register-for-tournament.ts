import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getQueryClient } from '@/components/commons/query-provider';
import { toast } from 'sonner';

type ResponseType = InferResponseType<
	(typeof client.api.tournament)[':tournamentID']['register']['$post']
>;
type RequestType = InferRequestType<
	(typeof client.api.tournament)[':tournamentID']['register']['$post']
>;

export function useRegisterForTournament() {
	const queryClient = getQueryClient();
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ param, json }) => {
			const response = await client.api.tournament[':tournamentID'][
				'register'
			]['$post']({
				param,
				json,
			});
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({ queryKey: ['tree'] });
			await queryClient.invalidateQueries({ queryKey: ['participants'] });
			router.back();
			toast.success('Erfolgreich zum Turnier angemeldet!');
		},
		onError: () => {
			toast.error('Anmelden zum Turnier fehlgeschlagen!');
		},
	});
}
