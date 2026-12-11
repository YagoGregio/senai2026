const db = require('../config/database.js');
const cripto = require('../utils/cripto.js');

const cadastrarAluno = async (req, res) => {
    const senhaHash = cripto.gerarHash(senha);

    const [resultado] = await db.query(
        'INSERT INTO alunos (nome, email, senha) VALUES (DEFAULT,?, ?, ?)',
        [nome, email, senhaHash]
    ); return {
        id: resultado.insertId,
        nome,
        email
    };
};

const listarAlunos = async () => {
    const [alunos] = await db.query('SELECT * FROM alunos');
    return alunos;
}

module.exports = {
    cadastrarAluno,
    listarAlunos
};