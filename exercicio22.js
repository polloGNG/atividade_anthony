class Fila {
  constructor() { this.itens = []; }
  enfileirar(i) { this.itens.push(i); }
  desenfileirar() { return this.itens.shift(); }
  frente() { return this.itens[0]; }
  tamanho() { return this.itens.length; }
}
module.exports = Fila;
