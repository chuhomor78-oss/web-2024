import fs from 'node:fs';

export default function watch(path, interval, callback) {
  let last = Date.now();
  const timer = setInterval(() => {
    fs.stat(path, (error, file) => {
      if (error) { clearInterval(timer); return callback(error); }
      if (file.mtimeMs > last) {
        last = file.mtimeMs;
        callback(null);
      }
    });
  }, interval);
  return timer;
}
