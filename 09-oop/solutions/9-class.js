export default class Cart {
  items = [];
  addItem(item, count = 1) { this.items.push({ item, count }); }
  getItems() { return this.items; }
  getCost() { return this.items.reduce((sum, { item, count }) => sum + item.price * count, 0); }
  getCount() { return this.items.reduce((sum, { count }) => sum + count, 0); }
}
