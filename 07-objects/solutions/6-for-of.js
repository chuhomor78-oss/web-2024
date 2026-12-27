export default function pick(object, keys) {
  const entries = [];
  for (const key of keys) {
    if (Object.hasOwn(object, key)) entries.push([key, object[key]]);
  }
  return Object.fromEntries(entries);
}
