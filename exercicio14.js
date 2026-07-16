const compor = (f, g) => x => f(g(x));
module.exports = compor;
