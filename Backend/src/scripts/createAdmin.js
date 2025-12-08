require('dotenv').config();
const { sequelize } = require('../config/database');
const Usuario = require('../models/Usuario');

const createAdmin = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão com banco estabelecida');

    const adminData = {
      nome_completo: 'Administrador',
      email: process.env.ADMIN_EMAIL || 'admin@soumaisadventure.com',
      data_nascimento: '1990-01-01',
      cpf: '000.000.000-00',
      senha: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'ADMIN'
    };

    const [admin, created] = await Usuario.findOrCreate({
      where: { email: adminData.email },
      defaults: adminData
    });

    if (created) {
      console.log('✅ Usuário admin criado com sucesso!');
      console.log(`📧 Email: ${adminData.email}`);
      console.log(`🔑 Senha: ${adminData.senha}`);
    } else {
      console.log('ℹ️  Usuário admin já existe');
      // Atualizar para garantir que é admin
      admin.role = 'ADMIN';
      await admin.save();
      console.log('✅ Role atualizada para ADMIN');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao criar admin:', error);
    process.exit(1);
  }
};

createAdmin();

