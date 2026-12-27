export default function magic(...numbers) {
  const total = numbers.reduce((sum, n) => sum + n, 0);
  const next = (...more) => magic(total, ...more);
  next.valueOf = () => total;
  return next;
}
