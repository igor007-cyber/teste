const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');

// Todas as rotas de admin requerem autenticação e role ADMIN
router.use(authenticateToken);
router.use(requireAdmin);

// Rotas de administração
router.get('/usuarios', adminController.listarUsuarios);
router.get('/usuarios/:id', adminController.obterUsuario);
router.put('/usuarios/:id/role', adminController.atualizarRole);
router.delete('/usuarios/:id', adminController.deletarUsuario);
router.get('/estatisticas', adminController.obterEstatisticas);
router.get('/cadastros/:periodo', adminController.cadastrosPorPeriodo);

module.exports = router;

