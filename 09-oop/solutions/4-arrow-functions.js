export default function each(objects, callback) {
  objects.forEach(object => callback.call(object));
}
