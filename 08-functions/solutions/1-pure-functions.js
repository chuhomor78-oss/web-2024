export function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

export default function sayPrimeOrNot(n) {
  console.log(isPrime(n) ? 'yes' : 'no');
}
