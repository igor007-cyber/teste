const express = require('express');
const router = express.Router();
const postagemController = require('../controllers/postagemController');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');

// Todas as rotas de postagem requerem autenticação e role ADMIN
router.use(authenticateToken);
router.use(requireAdmin);

// Rotas de postagens
router.get('/postagens', postagemController.listarPostagens);
router.get('/postagens/:id', postagemController.obterPostagem);
router.post('/postagens', postagemController.criarPostagem);
router.put('/postagens/:id', postagemController.atualizarPostagem);
router.delete('/postagens/:id', postagemController.deletarPostagem);

module.exports = router;

