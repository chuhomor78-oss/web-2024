export class Point {
  constructor(x, y) { this.x = x; this.y = y; }
  getX() { return this.x; }
  getY() { return this.y; }
  toString() { return '(' + this.x + ', ' + this.y + ')'; }
}

export class Segment {
  constructor(begin, end) { this.begin = begin; this.end = end; }
  getBeginPoint() { return this.begin; }
  getEndPoint() { return this.end; }
  toString() { return '[' + this.begin + ', ' + this.end + ']'; }
}
