const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Midia = sequelize.define('Midia', {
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
  url: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'A URL é obrigatória'
      }
    }
  },
  tipo: {
    type: DataTypes.ENUM('foto', 'video'),
    allowNull: false,
    defaultValue: 'foto',
    validate: {
      isIn: {
        args: [['foto', 'video']],
        msg: 'Tipo deve ser foto ou video'
      }
    }
  },
  ordem: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'midias',
  timestamps: true,
  underscored: true
});

module.exports = Midia;

