const { sequelize } = require('../config/database');
const Usuario = require('./Usuario');
const Postagem = require('./Postagem');
const Parada = require('./Parada');
const Midia = require('./Midia');

// Definir relacionamentos
Postagem.hasMany(Parada, { foreignKey: 'postagem_id', as: 'paradas' });
Parada.belongsTo(Postagem, { foreignKey: 'postagem_id', as: 'postagem' });

Postagem.hasMany(Midia, { foreignKey: 'postagem_id', as: 'midias' });
Midia.belongsTo(Postagem, { foreignKey: 'postagem_id', as: 'postagem' });

// Inicializar todos os models
const models = {
  Usuario,
  Postagem,
  Parada,
  Midia,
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
  Usuario,
  Postagem,
  Parada,
  Midia
};

