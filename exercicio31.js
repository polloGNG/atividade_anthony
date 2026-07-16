class RetanguloEquivalente {
  constructor(largura, altura) { Object.assign(this, {largura, altura}); }
  static saoEquivalentes(r1, r2) { return (r1.largura * r1.altura) === (r2.largura * r2.altura); }
}
module.exports = RetanguloEquivalente;
