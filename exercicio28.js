class Animal { constructor(nome) { this.nome = nome; } emitirSom() { return "Som de animal"; } }
class Cachorro extends Animal { emitirSom() { return "Au au"; } }
class Gato extends Animal { emitirSom() { return "Miau"; } }
module.exports = { Animal, Cachorro, Gato };
