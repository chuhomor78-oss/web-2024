import fs from 'node:fs/promises';

export function touch(path) {
  return fs.writeFile(path, '', { flag: 'wx' }).catch(error => {
    if (error.code !== 'EEXIST') throw error;
  });
}
