const intersecao = (a, b) => [...new Set(a)].filter(x => b.includes(x));
module.exports = intersecao;
