import { OpenAPIHono } from '@hono/zod-openapi';
import packageJSON from '../../package.json';
import { apiReference } from '@scalar/hono-api-reference';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';

export function makeRouter() {
	return new OpenAPIHono();
}

export function makeApp() {
	const app = makeRouter().basePath('/api');

	app.use(logger());
	app.use(
		cors({
			origin: process.env.NEXT_PUBLIC_APP_URL!,
			credentials: true,
		}),
	);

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
