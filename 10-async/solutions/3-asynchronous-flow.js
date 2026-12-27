import fs from 'node:fs';

export function compareFileSizes(first, second, callback) {
  fs.stat(first, (error, a) => {
    if (error) return callback(error);
    fs.stat(second, (err, b) => {
      if (err) return callback(err);
      callback(null, Math.sign(a.size - b.size));
    });
  });
}
