const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Postagem = sequelize.define('Postagem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'O título é obrigatório'
      },
      len: {
        args: [3, 255],
        msg: 'O título deve ter entre 3 e 255 caracteres'
      }
    }
  },
  data_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      isDate: {
        msg: 'Data de início inválida'
      },
      notEmpty: {
        msg: 'A data de início é obrigatória'
      }
    }
  },
  data_fim: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      isDate: {
        msg: 'Data de fim inválida'
      },
      notEmpty: {
        msg: 'A data de fim é obrigatória'
      }
    }
  },
  observacoes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  valor: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: {
        args: [0],
        msg: 'O valor não pode ser negativo'
      }
    }
  },
  importante: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  }
}, {
  tableName: 'postagens',
  timestamps: true,
  underscored: true
});

module.exports = Postagem;

