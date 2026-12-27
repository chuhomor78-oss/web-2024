export default function bubbleSort(values) {
  for (let end = values.length - 1; end > 0; end--) {
    let sorted = true;
    for (let i = 0; i < end; i++) {
      if (values[i] <= values[i + 1]) continue;
      [values[i], values[i + 1]] = [values[i + 1], values[i]];
      sorted = false;
    }
    if (sorted) break;
  }
  return values;
}
