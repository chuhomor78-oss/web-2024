export default function countWords(text) {
  const result = Object.create(null);
  for (const word of text.toLowerCase().match(/\S+/g) ?? []) {
    result[word] = (result[word] ?? 0) + 1;
  }
  return { ...result };
}
