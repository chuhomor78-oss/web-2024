export default class Time {
  constructor(hours, minutes) {
    this.hours = hours;
    this.minutes = minutes;
  }
  static fromString(text) { return new Time(...text.split(':')); }
  toString() { return this.hours + ':' + this.minutes; }
}
