export default function getChildren(users) {
  return users.flatMap(user => user.children ?? []);
}
