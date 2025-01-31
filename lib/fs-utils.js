import fs from 'node:fs';
import path from 'node:path';

export function isFolderVisible(filePath) {
  const folderName = path.basename(filePath);
  if (folderName.startsWith('.')) {
    return false;
  }
  return true;
}

export function isFileReadable(filePath) {
  try {
    fs.accessSync(filePath, fs.constants.R_OK);
    return true;
  } catch (_err) {
    return false;
  }
}
