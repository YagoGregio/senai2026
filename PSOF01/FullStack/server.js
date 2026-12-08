require('dotenv').config();

const express = require('express');

const cors = require('cors');

const produtoRoutes = require('./routes/produtoRoutes.js');
const usuarioRoutes = require('./routes/usuarioRoutes.js')

const app = express();

app.use(cors());


app.use(express.json());
app.use((req, res, next) => {
    console.log(req.method, req.originalUrl, req.headers['content-type'], req.body);
    next();
});

app.use(express.static('public'));

app.use('/api/produtos', produtoRoutes);
app.use('/api/usuarios', usuarioRoutes);

app.get('/api', (req, res) => {
    res.json({ mensagem: 'API de produtos funcionando!' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.use((req, res) => {
    console.log('404 em:', req.method, req.originalUrl);
    res.status(404).json({ erro: `Rota não encontrada: ${req.method} ${req.originalUrl}` });
});

console.log('DB:', process.env.DB_HOST, process.env.DB_USER, process.env.DB_NAME);

