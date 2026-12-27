import fs from 'node:fs/promises';

export function getTypes(paths) {
  return Promise.all(paths.map(path => fs.stat(path)
    .then(info => info.isDirectory() ? 'directory' : 'file')
    .catch(() => null)));
}
