require('dotenv').config();
const express = require('express');
const cors = require('cors');

const alunosRoutes = require('./routes/alunoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/alunos', alunosRoutes);

app.get('/', (req, res) => {
  res.send('Bem-vindo à API de Alunos!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

