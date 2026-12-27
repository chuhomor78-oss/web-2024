import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after } from 'node:test';

const original = process.cwd();
export const work = fs.mkdtempSync(join(tmpdir(), 'course-'));
process.chdir(work);
after(() => {
  process.chdir(original);
  fs.rmSync(work, {recursive:true, force:true});
});

for (const path of ['tasks','__tests__/etc','__tests__/tmp','__fixtures__/usr/local/bin','__fixtures__/usr/local/lib/sub']) {
  fs.mkdirSync(path, {recursive:true});
}
fs.writeFileSync('tasks/example.json', '{"files":["src/objects.js"],"config":true}');
fs.writeFileSync('__tests__/etc/hosts', 'localhost');
fs.writeFileSync('__fixtures__/example', 'first\nsecond\nthird');
fs.writeFileSync('__fixtures__/usr/local/bin/data', Buffer.alloc(186807));
fs.writeFileSync('Makefile', 'test:');
for (const file of ['1-asynchronous-code','3-asynchronous-flow']) {
  fs.copyFileSync(join(original, 'checks', '9-' + file + '.test.js'), '__tests__/' + file + '.tests.js');
}
