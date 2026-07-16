class Temperatura {
  constructor(celsius = 0) { this.celsius = celsius; }
  get fahrenheit() { return (this.celsius * 9/5) + 32; }
}
module.exports = Temperatura;
