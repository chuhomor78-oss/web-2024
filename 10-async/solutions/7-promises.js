import fs from 'node:fs/promises';

export function reverse(path) {
  return fs.readFile(path, 'utf8')
    .then(text => text.split('\n').reverse().join('\n'))
    .then(text => fs.writeFile(path, text));
}
