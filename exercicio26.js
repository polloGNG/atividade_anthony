class ContaBancariaPrivada {
  #saldo;
  constructor(saldo = 0) { this.#saldo = saldo; }
  depositar(v) { if (v > 0) this.#saldo += v; }
  sacar(v) { return v > 0 && v <= this.#saldo && !!(this.#saldo -= v); }
  consultarSaldo() { return this.#saldo; }
}
module.exports = ContaBancariaPrivada;
