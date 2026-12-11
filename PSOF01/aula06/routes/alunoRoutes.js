const express = require('express');
const router = express.Router();

const alunosController = require('../controllers/alunoController');

router.get('/', alunosController.listar);
router.get('/:id', alunosController.listarId);
router.post('/', alunosController.cadastrarAluno);
router.put('/:id', alunosController.atualizarAluno);
router.delete('/:id', alunosController.excluirAluno);

module.exports = router;