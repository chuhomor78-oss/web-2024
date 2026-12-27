export default function is(a, b) {
  return ['name', 'state', 'website'].every(key => a[key] === b[key]);
}
