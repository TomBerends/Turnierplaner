import { OpenAPIHono } from '@hono/zod-openapi';
import packageJSON from '../../package.json';
import { apiReference } from '@scalar/hono-api-reference';

export function makeRouter() {
	return new OpenAPIHono();
}

export function makeApp() {
	const app = makeRouter().basePath('/api');

	app.doc('/docs', {
		openapi: '3.0.0',
		info: {
			version: packageJSON.version,
			title: 'Turnierplaner API',
		},
	});

	app.get(
		'/reference',
		apiReference({
			theme: 'deepSpace',
			layout: 'classic',
			defaultHttpClient: {
				targetKey: 'javascript',
				clientKey: 'fetch',
			},
			spec: {
				url: '/api/docs',
			},
		}),
	);

	return app;
}
