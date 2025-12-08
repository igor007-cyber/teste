const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const { validateCadastro, validateLogin } = require('../middlewares/validator');
const { authenticateToken, requireUserOrAdmin } = require('../middlewares/auth');

// Rotas públicas
router.post('/cadastro', validateCadastro, authController.cadastrar);
router.post('/login', validateLogin, authController.login);

// Rotas protegidas - USER e ADMIN
router.get('/perfil', authenticateToken, requireUserOrAdmin, authController.getPerfil);
router.put('/perfil', authenticateToken, requireUserOrAdmin, userController.atualizarPerfil);
router.put('/alterar-senha', authenticateToken, requireUserOrAdmin, userController.alterarSenha);

module.exports = router;

