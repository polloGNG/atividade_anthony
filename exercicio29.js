const coroDeAnimais = animais => animais.map(a => `${a.nome}: ${a.emitirSom()}`);
module.exports = coroDeAnimais;
