export default function takeOldest(users, count = 1) {
  const byBirthday = (a, b) => Date.parse(a.birthday) - Date.parse(b.birthday);
  return [...users].sort(byBirthday).slice(0, count);
}
