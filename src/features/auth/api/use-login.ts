import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

type ResponseType = InferResponseType<typeof client.api.auth.login.$post>;
type RequestType = InferRequestType<typeof client.api.auth.login.$post>;

export function useLogin() {
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			console.log('Mutation wird ausgeführt mit:', json);
			const response = await client.api.auth.login.$post({
				json,
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.message || 'Login fehlgeschlagen');
			}

			return await response.json();
		},

		onSuccess: () => {
			router.push('/');
			router.refresh();
			toast.success('Erfolgreich angemeldet!');
		},
		onError: (error) => {
			toast.error('Login fehlgeschlagen!', {
				description: error.message || 'Bitte überprüfe deine Eingaben.',
			});
		},
	});
}
