require('dotenv').config();
const { sequelize } = require('../config/database');
const { syncModels } = require('../models');

const syncDatabase = async () => {
  try {
    console.log('🔄 Conectando ao banco de dados...');
    await sequelize.authenticate();
    console.log('✅ Conexão estabelecida com sucesso!');

    console.log('🔄 Sincronizando modelos (criando tabelas)...');
    await syncModels(false); // false = não recriar tabelas existentes
    
    console.log('✅ Banco de dados sincronizado com sucesso!');
    console.log('📊 Tabelas criadas/verificadas:');
    console.log('   - usuarios');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao sincronizar banco de dados:', error);
    process.exit(1);
  }
};

syncDatabase();

