import fs from 'node:fs';
import path from 'node:path';

export function isFolderVisible(filePath) {
  const folderName = path.basename(filePath);
  if (folderName.startsWith('.')) {
    return false;
  }
  if (process.platform === 'win32') {
    try {
      const stats = fs.statSync(filePath);
      // Windows hidden attribute: 0x2 (Hidden)
      return !Boolean(stats.mode & 0x2);
    } catch (_err) {
      return false;
    }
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
