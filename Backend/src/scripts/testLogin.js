require('dotenv').config();
const { sequelize } = require('../config/database');
const Usuario = require('../models/Usuario');

const testLogin = async () => {
  try {
    console.log('🔄 Conectando ao banco de dados...');
    await sequelize.authenticate();
    console.log('✅ Conexão estabelecida!\n');
    
    console.log('🔍 Testando login...\n');
    
    // Buscar usuário admin
    const email = 'admin@soumaisadventure.com';
    const password = 'admin123';
    
    console.log(`Email: ${email}`);
    console.log(`Senha: ${password}\n`);
    
    const usuario = await Usuario.findOne({ where: { email } });
    
    if (!usuario) {
      console.error('❌ Usuário não encontrado!');
      process.exit(1);
    }
    
    console.log('✅ Usuário encontrado:');
    console.log(`   ID: ${usuario.id}`);
    console.log(`   Nome: ${usuario.nome_completo}`);
    console.log(`   Email: ${usuario.email}`);
    console.log(`   Role: ${usuario.role}\n`);
    
    console.log('🔐 Testando comparação de senha...');
    const senhaValida = await usuario.comparePassword(password);
    
    if (senhaValida) {
      console.log('✅ Senha válida!');
    } else {
      console.error('❌ Senha inválida!');
      process.exit(1);
    }
    
    console.log('\n✅ Teste de login concluído com sucesso!');
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao testar login:', error);
    console.error('Stack:', error.stack);
    await sequelize.close();
    process.exit(1);
  }
};

testLogin();

