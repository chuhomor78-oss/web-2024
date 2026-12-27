export default function groupBy(items, key) {
  const groups = items.reduce((result, item) => {
    (result[item[key]] ??= []).push(item);
    return result;
  }, Object.create(null));
  return { ...groups };
}
