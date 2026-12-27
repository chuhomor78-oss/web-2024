import pick from './6-for-of.js';

export default function fill(target, keys, source) {
  return Object.assign(target, keys.length ? pick(source, keys) : source);
}
