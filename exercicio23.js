class No { constructor(valor) { this.valor = valor; this.proximo = null; } }
class ListaLigada {
  constructor() { this.cabeca = null; }
  adicionar(valor) {
    if (!this.cabeca) return this.cabeca = new No(valor);
    let atual = this.cabeca;
    while (atual.proximo) atual = atual.proximo;
    atual.proximo = new No(valor);
  }
  paraArray() {
    const arr = [];
    for (let atual = this.cabeca; atual; atual = atual.proximo) arr.push(atual.valor);
    return arr;
  }
}
module.exports = { No, ListaLigada };
