const maiorMenor = arr => arr?.length ? { maior: Math.max(...arr), menor: Math.min(...arr) } : { maior: undefined, menor: undefined };
module.exports = maiorMenor;
