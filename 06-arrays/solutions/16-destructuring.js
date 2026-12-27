export function getTheNearestLocation(locations, [x, y]) {
  let nearest = null;
  let distance = Infinity;
  for (const place of locations) {
    const [, [a, b]] = place;
    const current = Math.hypot(a - x, b - y);
    if (current < distance) {
      nearest = place;
      distance = current;
    }
  }
  return nearest;
}
