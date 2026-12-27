export default function get(object, path) {
  let current = object;
  for (const key of path) {
    if (current == null || !Object.hasOwn(current, key)) return null;
    current = current[key];
  }
  return current;
}
