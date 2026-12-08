const usuarioModel = require("../models/usuarioModel.js");

const cadastrar = async (req, res) => {
  try {
    const usuario = await usuarioModel.cadastrar(req.body);

    res.status(201).json(usuario);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const login = async (req, res) => {
  try {
    const usuario = await usuarioModel.login(req.body);

    if (usuario.length === 0) {
      res.status(401).json({ Info: "E-mail ou Senha Incorretos" });
    } else {
      res.status(200).json(usuario[0]);
    }
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const listar = async (req, res) => {
  try {
    const usuarios = await usuarioModel.listar();
    res.status(200).json(usuarios);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

module.exports = {
  cadastrar,
  login,
  listar
};