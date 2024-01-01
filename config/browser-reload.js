const chokidar = require('chokidar');
const Logger = require('../lib/Logger');
const isDev = require('../lib/isDev');

module.exports = async (app) => {
  if (!isDev) {
    return;
  }
  const watcher = chokidar.watch(['**/*.pug', '**/statics/**'], {
    ignored: 'node_modules/**',
  });
  watcher.on('ready', () => {
    watcher.on('all', (eventName, path) => {
      const { clientsCount } = app.io.engine;
      if (clientsCount > 0) {
        Logger.log(
          'info',
          `Browser reload caused by '${eventName}' for '${path}'.`,
        );
        app.io.emit('reload');
      }
    });
  });
};
