export default function make(numer = 0, denom = 1) {
  return {
    numer, denom,
    getNumer() { return this.numer; },
    getDenom() { return this.denom; },
    setNumer(n) { this.numer = n; },
    setDenom(d) { this.denom = d; },
    toString() { return this.numer + '/' + this.denom; },
    add(other) {
      const n = this.numer * other.getDenom() + this.denom * other.getNumer();
      return make(n, this.denom * other.getDenom());
    },
  };
}
