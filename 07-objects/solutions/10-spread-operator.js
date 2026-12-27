export default function make(name, options = {}) {
  return { name, state: 'moderating', createdAt: Date.now(), ...options };
}
