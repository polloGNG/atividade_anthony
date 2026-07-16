const contarOcorrencias = str => [...str].reduce((acc, char) => (acc[char] = (acc[char] || 0) + 1, acc), {});
module.exports = contarOcorrencias;
