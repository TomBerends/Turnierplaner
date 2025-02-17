import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

type ResponseType = InferResponseType<(typeof client.api.tournament)['$post']>;
type RequestType = InferRequestType<(typeof client.api.tournament)['$post']>;

export function UseTournament() {
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.tournament['$post']({
				json,
			});
			return await response.json();
		},
		onSuccess: (data) => {
			if (data.success) {
				router.push('/dashboard'); // Navigiere nach dem Absenden zum Dashboard
			}
		},
	});
}
