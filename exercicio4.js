const fibonacci = n => Array.from({length: n}).reduce((acc, _, i) => acc.concat(i < 2 ? i : acc[i-1] + acc[i-2]), []);
module.exports = fibonacci;
