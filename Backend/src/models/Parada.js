const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Parada = sequelize.define('Parada', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  postagem_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'postagens',
      key: 'id'
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  nome: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'O nome da parada é obrigatório'
      }
    }
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  ordem: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'paradas',
  timestamps: true,
  underscored: true
});

module.exports = Parada;

