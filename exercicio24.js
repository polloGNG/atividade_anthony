class Retangulo {
  constructor(largura, altura) { Object.assign(this, {largura, altura}); }
  area() { return this.largura * this.altura; }
  perimetro() { return 2 * (this.largura + this.altura); }
}
module.exports = Retangulo;
