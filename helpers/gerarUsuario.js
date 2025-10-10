function gerarUsuario(prefix = 'gabriel') {
  const random = Math.floor(Math.random() * 10000);
  return `${prefix}_${random}`;
}

module.exports = { gerarUsuario };
