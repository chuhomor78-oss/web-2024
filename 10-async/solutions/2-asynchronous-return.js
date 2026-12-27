import fs from 'node:fs';

export default function write(path, data, callback) {
  fs.writeFile(path, data, callback);
}
