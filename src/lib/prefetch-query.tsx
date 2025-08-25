import {
	dehydrate,
	FetchQueryOptions,
	HydrationBoundary,
} from '@tanstack/react-query';
import { getQueryClient } from '@/lib/query-client';
import { ReactNode } from 'react';

function asArray<T>(item: T | T[]): T[] {
	return Array.isArray(item) ? item : [item];
}

export async function PrefetchQuery({
	children,
	queries,
}: {
	children: ReactNode;
	queries: FetchQueryOptions | FetchQueryOptions[];
}) {
	const queryClient = getQueryClient();

	for (const query of asArray(queries)) {
		await queryClient.prefetchQuery(query);
	}

	const dehydratedState = dehydrate(queryClient);

	return (
		<HydrationBoundary state={dehydratedState}>
			{children}
		</HydrationBoundary>
	);
}
