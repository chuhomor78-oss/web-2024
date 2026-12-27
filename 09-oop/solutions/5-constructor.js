export function Point(x, y) {
  this.x = x;
  this.y = y;
}
Point.prototype.getX = function () { return this.x; };
Point.prototype.getY = function () { return this.y; };

export function Segment(begin, end) {
  this.beginPoint = begin;
  this.endPoint = end;
}
Segment.prototype.getBeginPoint = function () { return this.beginPoint; };
Segment.prototype.getEndPoint = function () { return this.endPoint; };

export function reverse(segment) {
  const copy = p => new Point(p.getX(), p.getY());
  return new Segment(copy(segment.getEndPoint()), copy(segment.getBeginPoint()));
}
