import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { getQueryClient } from '@/lib/query-client';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

type ResponseType = InferResponseType<typeof client.api.auth.logout.$post>;

export function useLogout() {
	const queryClient = getQueryClient();
	const router = useRouter();

	return useMutation<ResponseType, Error>({
		mutationFn: async () => {
			const response = await client.api.auth.logout.$post({});
			if (!response.ok) {
				throw new Error('FEHLER!');
			}
			return await response.json();
		},
		onSuccess: async ({}) => {
			await queryClient.invalidateQueries({ queryKey: ['session'] });
			router.push('/');
			window.location.reload();
			toast.success('Erfolgreich ausgeloggt!');
		},
		onError: () => {
			toast.error('Logout fehlgeschlagen!');
		},
	});
}
