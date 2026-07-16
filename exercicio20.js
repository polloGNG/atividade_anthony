const contarPalavras = frase => (frase.toLowerCase().match(/\b\w+\b/g) || []).reduce((m, p) => m.set(p, (m.get(p) || 0) + 1), new Map());
module.exports = contarPalavras;
