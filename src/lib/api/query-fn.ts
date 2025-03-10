import { Endpoint } from './endpoint';
import { cookies } from './cookies';

export type QueryFn<TReturn> = () => Promise<TReturn>;
export type QueryFnFactory<TArgs, TReturn> = (args: TArgs) => QueryFn<TReturn>;
export type ResponseProcessor<TResponse, TReturn> = (
	response: TResponse,
) => Promise<TReturn>;

export interface MakeQueryFnFactoryOptions {
	includeCookies?: boolean;
}

export interface MakeQueryFnFactoryParams<TArgs, TResponse, TReturn> {
	endpoint: Endpoint<TArgs, TResponse>;
	responseProcessor: ResponseProcessor<TResponse, TReturn>;
	options?: MakeQueryFnFactoryOptions;
}

export const makeQueryFnFactory = <TArgs, TResponse, TReturn>({
	endpoint: fetchEndpoint,
	responseProcessor: processResponse,
	options,
}: MakeQueryFnFactoryParams<TArgs, TResponse, TReturn>): QueryFnFactory<
	TArgs,
	TReturn
> => {
	return (args: TArgs): QueryFn<TReturn> => {
		if (!(options && options.includeCookies)) {
			return async () => {
				const response: TResponse = await fetchEndpoint(args);
				return processResponse(response);
			};
		}

		return async () => {
			const cookie = (await cookies()).toString();
			const response: TResponse = await fetchEndpoint(args, {
				headers: {
					cookie,
				},
			});
			return processResponse(response);
		};
	};
};
