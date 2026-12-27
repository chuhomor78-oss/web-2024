export function calculateSum(numbers) {
  let sum = 0;
  for (const n of numbers) if (n % 3 === 0) sum += n;
  return sum;
}
