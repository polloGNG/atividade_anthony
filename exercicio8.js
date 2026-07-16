const contarVogais = str => (str.match(/[aeiouáéíóúãõâêîôû]/gi) || []).length;
module.exports = contarVogais;
