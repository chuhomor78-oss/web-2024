import fs from 'node:fs';

export default function print(path) {
  fs.readFile(path, 'utf8', (error, text) => {
    if (error) return console.error(error.message);
    console.log(text);
  });
}
