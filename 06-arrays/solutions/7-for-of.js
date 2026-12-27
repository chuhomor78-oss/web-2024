export default function calculateAverage(numbers) {
  if (!numbers.length) return null;
  let sum = 0;
  for (const n of numbers) sum += n;
  return sum / numbers.length;
}
