export default function getFreeDomainsCount(emails) {
  const free = new Set(['yahoo.com', 'gmail.com', 'yandex.ru', 'hotmail.com']);
  return emails.map(email => email.split('@')[1])
    .filter(domain => free.has(domain))
    .reduce((counts, domain) => {
      counts[domain] = (counts[domain] ?? 0) + 1;
      return counts;
    }, {});
}
