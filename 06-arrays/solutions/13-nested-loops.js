// В автономном режиме можно запустить упражнение до npm install.
const { default: uniq } = await import('lodash/uniq.js').catch(() => ({
  default: items => [...new Set(items)],
}));

export default function getSameCount(left, right) {
  const values = uniq(right);
  let count = 0;
  for (const a of uniq(left)) {
    for (const b of values) {
      if (a === b) {
        count++;
        break;
      }
    }
  }
  return count;
}
