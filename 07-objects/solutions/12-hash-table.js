import { crc32 } from 'node:zlib';

export const make = () => [];
const index = key => crc32(String(key)) % 65536;

export function set(map, key, value) {
  const slot = index(key);
  if (map[slot] && map[slot][0] !== key) return false;
  map[slot] = [key, value];
  return true;
}

export function get(map, key, fallback = null) {
  const entry = map[index(key)];
  return entry && entry[0] === key ? entry[1] : fallback;
}
