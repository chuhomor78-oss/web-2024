export function get(items, index, fallback = null) {
  return Object.hasOwn(items, index) ? items[index] : fallback;
}
