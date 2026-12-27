export default function makeUser({ id = null, friends = [] } = {}) {
  return { id, friends, getId: () => id, getFriends: () => friends.slice() };
}

export function getMutualFriends(first, second) {
  const ids = new Set(second.getFriends().map(friend => friend.id));
  return first.getFriends().filter(friend => ids.has(friend.id));
}
