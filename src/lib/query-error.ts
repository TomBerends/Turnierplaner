function hasMessage(obj: unknown): obj is { message: string } {
	return (
		typeof obj === 'object' &&
		obj !== null &&
		'message' in obj &&
		typeof (obj as { message?: unknown }).message === 'string'
	);
}

function inferMessage<TResponse>(response: TResponse): string | undefined {
	return hasMessage(response) ? response.message : undefined;
}

export class QueryError<TResponse> extends Error {
	response: TResponse;

	constructor(response: TResponse) {
		super(inferMessage<TResponse>(response));
		this.name = 'QueryError';

		this.response = response;

		Object.setPrototypeOf(this, QueryError.prototype);
	}
}
