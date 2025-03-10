import { QueryFn, QueryFnFactory } from './query-fn';

export interface BaseQueryOptions {
	queryKey: any[];
}

export type BaseQueryOptionsFactoryWithoutArgs = () => BaseQueryOptions;
export type BaseQueryOptionsFactory<TArgs> = (args: TArgs) => BaseQueryOptions;

export interface MakeBaseQueryOptionsFactoryParams<TArgs> {
	baseQueryKey: any[];
	argReducer?: (args: TArgs) => any[];
}

export function makeBaseQueryOptionsFactory({
	baseQueryKey,
}: Omit<
	MakeBaseQueryOptionsFactoryParams<never>,
	'argReducer'
>): BaseQueryOptionsFactoryWithoutArgs;
export function makeBaseQueryOptionsFactory<TArgs>({
	baseQueryKey,
	argReducer,
}: Required<
	MakeBaseQueryOptionsFactoryParams<TArgs>
>): BaseQueryOptionsFactory<TArgs>;
export function makeBaseQueryOptionsFactory<TArgs>({
	baseQueryKey,
	argReducer,
}: MakeBaseQueryOptionsFactoryParams<TArgs>):
	| BaseQueryOptionsFactoryWithoutArgs
	| BaseQueryOptionsFactory<TArgs> {
	if (!argReducer) {
		return () => ({ queryKey: baseQueryKey });
	}

	return (args: TArgs): BaseQueryOptions => ({
		queryKey: [...baseQueryKey, ...argReducer(args)],
	});
}

export interface QueryOptions<TReturn> extends BaseQueryOptions {
	queryFn: QueryFn<TReturn>;
}

export type QueryOptionsFactory<TArgs, TReturn> = ({
	args,
	options,
}: {
	args: TArgs;
	options?: QueryOptionsFactoryOptions;
}) => BaseQueryOptions | QueryOptions<TReturn>;

export interface MakeQueryOptionsFactoryParams<TArgs, TReturn> {
	baseQueryOptionsFactory: BaseQueryOptionsFactory<TArgs>;
	queryFnFactory: QueryFnFactory<TArgs, TReturn>;
}

export interface QueryOptionsFactoryOptions {
	lean?: boolean;
}

export const makeQueryOptionsFactory = <TArgs, TReturn>({
	baseQueryOptionsFactory: makeBaseOptions,
	queryFnFactory: makeQueryFn,
}: MakeQueryOptionsFactoryParams<TArgs, TReturn>): QueryOptionsFactory<
	TArgs,
	TReturn
> => {
	return ({
		args,
		options,
	}: {
		args: TArgs;
		options?: QueryOptionsFactoryOptions;
	}): BaseQueryOptions | QueryOptions<TReturn> => {
		const baseQueryOptions: BaseQueryOptions = makeBaseOptions(args);

		if (options && options.lean) {
			return baseQueryOptions;
		}

		const queryFn: QueryFn<TReturn> = makeQueryFn(args);
		return {
			...baseQueryOptions,
			queryFn,
		};
	};
};
