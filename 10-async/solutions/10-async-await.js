import fs from 'node:fs/promises';

export async function exchange(first, second) {
  const [a, b] = await Promise.all([fs.readFile(first), fs.readFile(second)]);
  await Promise.all([fs.writeFile(first, b), fs.writeFile(second, a)]);
}
