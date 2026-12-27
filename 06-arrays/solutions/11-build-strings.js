export default function buildDefinitionList(entries) {
  if (!entries.length) return '';
  const html = entries.map(([term, text]) => '<dt>' + term + '</dt><dd>' + text + '</dd>');
  return '<dl>' + html.join('') + '</dl>';
}
