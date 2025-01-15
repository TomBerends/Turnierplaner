import path from 'node:path';
import express from 'express';
import logger from '../lib/logger.js';
import isDev from '../lib/is-dev.js';

const FIVE_MINUTES_IN_MS = 5 * 60 * 1000;
const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;

const noCache = {
  maxAge: 0,
  etag: false,
};
const cacheForFiveMinutes = {
  maxAge: FIVE_MINUTES_IN_MS,
};
const cacheForOneDay = {
  maxAge: ONE_DAY_IN_MS,
};

export default async (app) => {
  const templateAssetsDir = path.join(import.meta.dirname, '..', 'assets');
  app.use(
    express.static(templateAssetsDir, isDev ? noCache : cacheForFiveMinutes),
  );
  const htmxJs = path.join(
    import.meta.dirname,
    '..',
    'node_modules',
    'htmx.org',
    'dist',
    'htmx.min.js',
  );
  app.use('/javascripts/htmx.js', express.static(htmxJs, cacheForOneDay));

  const { modules } = app;
  if (!modules) {
    logger.log('warn', 'Modules have not been initialized');
  } else {
    modules
      .filter((module) => !!module.assets)
      .forEach((module) =>
        app.use(`/${module.name}`, express.static(module.assets)),
      );
  }
};
