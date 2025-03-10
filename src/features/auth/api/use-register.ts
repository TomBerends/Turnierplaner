import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

type ResponseType = InferResponseType<typeof client.api.auth.register.$post>;
type RequestType = InferRequestType<typeof client.api.auth.register.$post>;

export function useRegister() {
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.auth.register.$post({
				json,
			});
			return await response.json();
		},
		onSuccess: () => {
			router.push('/');
			toast.success('Erfolgreich angemeldet!');
		},
		onError: (error) => {
			toast.error('Login fehlgeschlagen!', {
				description: error.message || 'Bitte überprüfe deine Eingaben.',
			});
		},
	});
}
