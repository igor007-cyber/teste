const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const adminRoutes = require('./adminRoutes');
const postagemRoutes = require('./postagemRoutes');
const uploadRoutes = require('./uploadRoutes');

// Rotas da API
router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/admin', postagemRoutes);
router.use('/admin', uploadRoutes);

// Rota de teste
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API está funcionando!',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;

