import { ClientRequestOptions } from 'hono';

export type Endpoint<TArgs, TResponse> = (
	args: TArgs,
	options?: ClientRequestOptions,
) => Promise<TResponse>;
