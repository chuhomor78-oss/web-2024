export function swap(items) {
  const end = items.length - 1;
  if (end > 0) {
    const first = items[0];
    items[0] = items[end];
    items[end] = first;
  }
  return items;
}
