const path = require('path');
const express = require('express');
const Logger = require('../lib/Logger');

module.exports = async (app) => {
  const templateStaticsDir = path.join(__dirname, '..', 'templates', 'statics');
  app.use(express.static(templateStaticsDir));

  const { modules } = app;
  if (!modules) {
    Logger.log('warn', 'Modules have not been initialized');
  } else {
    modules
      .filter((module) => !!module.statics)
      .forEach((module) =>
        app.use(`/${module.name}`, express.static(module.statics)),
      );
  }
};
