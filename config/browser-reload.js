import { glob } from 'node:fs/promises';
import { watch } from 'chokidar';
import logger from '../lib/logger.js';
import isDev from '../lib/is-dev.js';

export default async (app) => {
  if (!isDev) {
    return;
  }
  const watcher = watch(
    await Array.fromAsync(glob(['**/*.pug', '**/assets/**'])),
  );
  watcher.on('ready', () => {
    watcher.on('all', (eventName, path) => {
      const { clientsCount } = app.io.engine;
      if (clientsCount > 0) {
        logger.log(
          'info',
          `Browser reload caused by '${eventName}' for '${path}'.`,
        );
        app.io.emit('reload');
      }
    });
  });
};
