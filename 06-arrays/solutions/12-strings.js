export default function makeCensored(text, banned) {
  const words = new Set(banned);
  return text.split(' ').map(word => words.has(word) ? '$#%!' : word).join(' ');
}
