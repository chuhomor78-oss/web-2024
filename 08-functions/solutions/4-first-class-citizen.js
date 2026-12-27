export default function run(text) {
  function takeLast(value, n) {
    const chars = [...value];
    if (chars.length < n) return null;
    return chars.slice(-n).reverse().join('');
  }
  return takeLast(text, 4);
}
