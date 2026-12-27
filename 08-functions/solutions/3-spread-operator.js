export default function convert(...dates) {
  return dates.map(parts => new Date(...parts).toDateString());
}
