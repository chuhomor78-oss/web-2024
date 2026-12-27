export function getMax([first, ...rest]) {
  if (first === undefined) return null;
  return rest.reduce((max, n) => n > max ? n : max, first);
}
