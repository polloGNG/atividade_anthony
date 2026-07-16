class Pilha {
  constructor() { this.itens = []; }
  empilhar(i) { this.itens.push(i); }
  desempilhar() { return this.itens.pop(); }
  topo() { return this.itens.at(-1); }
  estaVazia() { return !this.itens.length; }
}
module.exports = Pilha;
