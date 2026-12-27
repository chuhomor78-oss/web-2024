import fs from 'node:fs';

export function move(source, target, callback) {
  fs.readFile(source, (error, data) => {
    if (error) return callback(error);
    fs.writeFile(target, data, err => {
      if (err) return callback(err);
      fs.unlink(source, callback);
    });
  });
}
