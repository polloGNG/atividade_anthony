const ehPalindromo = str => { const s = str.toLowerCase().replace(/\W/g, ''); return s === [...s].reverse().join(''); };
module.exports = ehPalindromo;
