const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');

// Todas as rotas de upload requerem autenticação e role ADMIN
router.use(authenticateToken);
router.use(requireAdmin);

// Rota para upload de arquivo
router.post('/upload', uploadController.uploadFile);

module.exports = router;

