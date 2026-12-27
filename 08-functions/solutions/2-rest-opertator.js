const { default: sum } = await import('lodash/sum.js').catch(() => ({
  default: items => items.reduce((total, n) => total + n, 0),
}));

export default function average(...numbers) {
  return numbers.length ? sum(numbers) / numbers.length : null;
}
