import fs from 'node:fs/promises';
import { join } from 'node:path';

// В автономном режиме параллельный обход выполняется через Promise.all.
const { default: async } = await import('async').catch(() => ({
  default: { map: (files, fn) => Promise.all(files.map(fn)) },
}));

export function getDirectorySize(path, callback) {
  fs.readdir(path, { withFileTypes: true })
    .then(entries => async.map(entries.filter(e => e.isFile()),
      async entry => (await fs.stat(join(path, entry.name))).size))
    .then(sizes => sizes.reduce((sum, size) => sum + size, 0))
    .then(size => callback(null, size), callback);
}
