import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const apiEndpoint = client.api.auth.login.$post;

type ResponseType = InferResponseType<typeof apiEndpoint>;
type RequestType = InferRequestType<typeof apiEndpoint>;

export function useLogin() {
	const queryClient = getQueryClient();
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await apiEndpoint({ json });
			if (!response.ok) {
				throw new Error((await response.json()).message);
			}
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({ queryKey: ['session'] });
			router.push('/');
			window.location.reload();
			toast.success('Erfolgreich angemeldet!');
		},
		onError: (error) => {
			toast.error('Login fehlgeschlagen!', {
				description: error.message || 'Bitte überprüfe deine Eingaben.',
			});
		},
	});
}
