export function getWeekends(format = 'long') {
  return format === 'short' ? ['sat', 'sun'] : ['saturday', 'sunday'];
}
