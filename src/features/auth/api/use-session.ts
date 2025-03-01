import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/rpc';

export const useSession = () => {
	return useQuery({
		queryKey: ['session'],
		queryFn: async () => {
			const response = await client.api.auth.session.$get();

			if (!response.ok) {
				return null;
			}

			return await response.json();
		},
	});
};
