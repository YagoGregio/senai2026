const usuarioModel = require("../models/usuarioModel");

const cadastrar = async (req, res) => {
    try {
        const usuario = await usuarioModel.cadastrar(req.body);

        res.json(usuario).status(201).end();
    }catch (err) {
        res.json(err.message).status(500).end();
    }
};

const login = async (req, res) => {
    try {
        const usuario = await usuarioModel.login(req.body);

        if (usuario.length === 0) {
            return res.status(401).json({ info: "E-mail ou Senha Incorretos" });
        }

        res.status(200).json(usuario[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
};

module.exports = {
    cadastrar,
    login
};