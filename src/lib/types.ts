import { RouteConfig, RouteHandler } from '@hono/zod-openapi';

export type AppHandler<R extends RouteConfig> = RouteHandler<R>;
