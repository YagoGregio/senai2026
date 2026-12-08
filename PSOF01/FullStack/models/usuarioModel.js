const db = require("../config/database.js");
const cripto = require("../utils/cripto.js");

const cadastrar = async ({ nome, email, senha }) => {
  const senhaHash = cripto.gerarHash(senha);
  const isadmin = 0; // não aceitar do cliente

  const [resultado] = await db.query(
    "INSERT INTO usuarios (nome, email, senha, isadmin) VALUES (?, ?, ?, ?)",
    [nome, email, senhaHash, isadmin],
  );

  return {
    id: resultado.insertId,
    nome,
    email,
    isadmin,
  };
};

const login = async ({ email, senha }) => {
  const [linha] = await db.query("SELECT * FROM usuarios WHERE email = ?", [
    email,
  ]);

  if (linha.length === 0 || !cripto.verificarSenha(senha, linha[0].senha)) {
    return [];
  }

  delete linha[0].senha;
  return linha;
};

const listar = async () => {
  const [linhas] = await db.query(
    "SELECT id, nome, email, isadmin FROM usuarios" // sem a coluna senha
  );
  return linhas;
};


module.exports = {
  login,
  cadastrar,
  listar
};