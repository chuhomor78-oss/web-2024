export default function getSameParity(numbers) {
  const parity = Math.abs(numbers[0] % 2);
  return numbers.filter(n => Math.abs(n % 2) === parity);
}
