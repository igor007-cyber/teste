const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome_completo: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'O nome completo é obrigatório'
      },
      len: {
        args: [3, 255],
        msg: 'O nome deve ter entre 3 e 255 caracteres'
      }
    }
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: {
      msg: 'Este email já está cadastrado'
    },
    validate: {
      isEmail: {
        msg: 'Email inválido'
      },
      notEmpty: {
        msg: 'O email é obrigatório'
      }
    }
  },
  data_nascimento: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      isDate: {
        msg: 'Data de nascimento inválida'
      },
      notEmpty: {
        msg: 'A data de nascimento é obrigatória'
      }
    }
  },
  cpf: {
    type: DataTypes.STRING(14),
    allowNull: false,
    unique: {
      msg: 'Este CPF já está cadastrado'
    },
    validate: {
      notEmpty: {
        msg: 'O CPF é obrigatório'
      },
      len: {
        args: [11, 14],
        msg: 'CPF inválido'
      }
    }
  },
  celular: {
    type: DataTypes.STRING(15),
    allowNull: true
  },
  cidade: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  estado: {
    type: DataTypes.STRING(2),
    allowNull: true
  },
  senha: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'A senha é obrigatória'
      },
      len: {
        args: [6, 255],
        msg: 'A senha deve ter no mínimo 6 caracteres'
      }
    }
  },
  role: {
    type: DataTypes.ENUM('USER', 'ADMIN'),
    allowNull: false,
    defaultValue: 'USER',
    validate: {
      isIn: {
        args: [['USER', 'ADMIN']],
        msg: 'Role deve ser USER ou ADMIN'
      }
    }
  }
}, {
  tableName: 'usuarios',
  hooks: {
    beforeCreate: async (usuario) => {
      if (usuario.senha) {
        const salt = await bcrypt.genSalt(10);
        usuario.senha = await bcrypt.hash(usuario.senha, salt);
      }
    },
    beforeUpdate: async (usuario) => {
      if (usuario.changed('senha')) {
        const salt = await bcrypt.genSalt(10);
        usuario.senha = await bcrypt.hash(usuario.senha, salt);
      }
    }
  }
});

// Método para comparar senha
Usuario.prototype.comparePassword = async function(senha) {
  return await bcrypt.compare(senha, this.senha);
};

// Método para retornar dados sem a senha
Usuario.prototype.toJSON = function() {
  const values = { ...this.get() };
  delete values.senha;
  return values;
};

module.exports = Usuario;

