export default function sequenceSum(start, end) {
  if (start > end) return NaN;
  if (start === end) return start;
  return start + sequenceSum(start + 1, end);
}
