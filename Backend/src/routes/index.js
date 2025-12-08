const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const adminRoutes = require('./adminRoutes');

// Rotas da API
router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);

// Rota de teste
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API está funcionando!',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;

