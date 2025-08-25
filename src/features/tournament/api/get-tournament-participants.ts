import { InferResponseType } from 'hono';
import { client } from '@/lib/rpc';
import {
	ClientErrorStatusCode,
	ServerErrorStatusCode,
	SuccessStatusCode,
} from 'hono/utils/http-status';
import { useQuery } from '@tanstack/react-query';
import { QueryError } from '@/lib/query-error';

const endpoint = client.api.tournament[':tournamentID'].participants.$get;
type Endpoint = typeof endpoint;

export type SuccessResponseType = InferResponseType<
	Endpoint,
	SuccessStatusCode
>;
export type ErrorResponseType = InferResponseType<
	Endpoint,
	ClientErrorStatusCode | ServerErrorStatusCode
>;

export const makeBaseQueryOptions = ({
	tournamentID,
}: {
	tournamentID: string;
}) => {
	return {
		queryKey: ['tournament', 'participants', { tournamentID }],
	};
};

export const makeQueryOptions = ({
	tournamentID,
}: {
	tournamentID: string;
}) => {
	return {
		...makeBaseQueryOptions({ tournamentID }),
		queryFn: async () => {
			const response = await endpoint({ param: { tournamentID } });
			if (!response.ok) {
				throw new QueryError(await response.json());
			}
			return response.json();
		},
	};
};

export const useGetTournamentParticipants = ({
	param: { tournamentID },
}: {
	param: { tournamentID: string };
}) => {
	return useQuery<SuccessResponseType, QueryError<ErrorResponseType>>(
		makeQueryOptions({ tournamentID }),
	);
};
