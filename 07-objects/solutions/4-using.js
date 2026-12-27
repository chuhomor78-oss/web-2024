export default function getDomainInfo(domain) {
  const parts = domain.split('://');
  const name = parts.pop();
  return { scheme: parts[0] || 'http', name };
}
