import { InferRequestType, InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

type ResponseType = InferResponseType<typeof client.api.auth.login.$post>;
type RequestType = InferRequestType<typeof client.api.auth.login.$post>;

export function useLogin() {
	const router = useRouter();

	return useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.auth.login.$post({
				json,
			});
			return await response.json();
		},
		onSuccess: (response) => {
			if (response.success) {
				router.push('/');
				router.refresh();
			}
		},
	});
}
