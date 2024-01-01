const fs = require('fs');

const isFileReadable = (filePath) => {
  try {
    fs.accessSync(filePath, fs.constants.R_OK);
    return true;
  } catch (_err) {
    return false;
  }
};

module.exports = isFileReadable;
