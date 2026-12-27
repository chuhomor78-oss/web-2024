export default function getGirlFriends(users) {
  return users.flatMap(user => user.friends ?? []).filter(friend => friend.gender === 'female');
}
