const { sequelize } = require('../config/database');
const Usuario = require('./Usuario');

// Inicializar todos os models
const models = {
  Usuario,
  sequelize
};

// Sincronizar modelos (criar tabelas se não existirem)
const syncModels = async (force = false) => {
  try {
    await sequelize.sync({ force });
    console.log('✅ Modelos sincronizados com sucesso.');
  } catch (error) {
    console.error('❌ Erro ao sincronizar modelos:', error);
  }
};

module.exports = { 
  models, 
  syncModels,
  Usuario // Exportar diretamente para compatibilidade
};

