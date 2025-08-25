import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/rpc';
import { InferResponseType } from 'hono';
import {
	SuccessStatusCode,
	ClientErrorStatusCode,
	ServerErrorStatusCode,
} from 'hono/utils/http-status';
import { QueryError } from '@/lib/query-error';
import { cookies } from '@/lib/cookies';

const endpoint = client.api.auth.session.$get;
export type Endpoint = typeof endpoint;

export type SuccessResponseType = InferResponseType<
	Endpoint,
	SuccessStatusCode
>;
export type ErrorResponseType = InferResponseType<
	Endpoint,
	ClientErrorStatusCode | ServerErrorStatusCode
>;

export const baseQueryOptions = {
	queryKey: ['session'],
};

export const queryOptions = {
	...baseQueryOptions,
	queryFn: async () => {
		const response = await endpoint(
			{},
			{ init: { headers: { cookie: (await cookies()).toString() } } },
		);
		if (!response.ok) {
			throw new QueryError(await response.json());
		}
		return response.json();
	},
};

export const useGetSession = () => {
	return useQuery<SuccessResponseType, QueryError<ErrorResponseType>>(
		queryOptions,
	);
};
