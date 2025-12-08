require('dotenv').config();
const { Sequelize } = require('sequelize');

console.log('🔍 Verificando configurações...\n');
console.log('Configurações do banco:');
console.log(`  Host: ${process.env.DB_HOST || 'localhost'}`);
console.log(`  Port: ${process.env.DB_PORT || 5432}`);
console.log(`  Database: ${process.env.DB_NAME || 'soumaisadventure'}`);
console.log(`  User: ${process.env.DB_USER || 'postgres'}`);
console.log(`  Password: ${process.env.DB_PASSWORD ? '***' + process.env.DB_PASSWORD.slice(-2) : '(não configurada)'}`);
console.log(`  SSL: ${process.env.DB_SSL || 'false'}\n`);

const sequelize = new Sequelize(
  process.env.DB_NAME || 'soumaisadventure',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: process.env.DB_SSL === 'true' ? {
        require: true,
        rejectUnauthorized: false
      } : false
    }
  }
);

const testConnection = async () => {
  try {
    console.log('🔄 Tentando conectar ao PostgreSQL 18...');
    await sequelize.authenticate();
    console.log('✅ Conexão estabelecida com sucesso!\n');
    
    // Verificar versão do PostgreSQL
    const [results] = await sequelize.query('SELECT version();');
    console.log('📊 Versão do PostgreSQL:');
    console.log(`   ${results[0].version}\n`);
    
    // Verificar se o banco existe
    const [dbCheck] = await sequelize.query(`
      SELECT EXISTS (
        SELECT FROM pg_database WHERE datname = '${process.env.DB_NAME || 'soumaisadventure'}'
      );
    `);
    
    if (dbCheck[0].exists) {
      console.log(`✅ Banco de dados "${process.env.DB_NAME || 'soumaisadventure'}" existe!`);
    } else {
      console.log(`⚠️  Banco de dados "${process.env.DB_NAME || 'soumaisadventure'}" não existe!`);
      console.log('💡 Crie o banco usando: CREATE DATABASE soumaisadventure;');
    }
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Erro ao conectar:\n');
    
    if (error.original) {
      if (error.original.code === '28P01') {
        console.error('🔐 ERRO DE AUTENTICAÇÃO');
        console.error('   A senha do PostgreSQL está incorreta.\n');
        console.error('📝 SOLUÇÃO:');
        console.error('   1. Abra o pgAdmin ou use psql');
        console.error('   2. Conecte-se ao PostgreSQL');
        console.error('   3. Execute: ALTER USER postgres WITH PASSWORD \'sua_nova_senha\';');
        console.error('   4. Atualize o arquivo .env com a nova senha em DB_PASSWORD\n');
      } else if (error.original.code === '3D000') {
        console.error('📦 BANCO DE DADOS NÃO EXISTE');
        console.error(`   O banco "${process.env.DB_NAME || 'soumaisadventure'}" não foi criado.\n`);
        console.error('📝 SOLUÇÃO:');
        console.error('   Execute no PostgreSQL: CREATE DATABASE soumaisadventure;');
      } else if (error.original.code === 'ECONNREFUSED') {
        console.error('🔌 SERVIDOR NÃO ESTÁ RODANDO');
        console.error('   O PostgreSQL não está respondendo na porta especificada.\n');
        console.error('📝 SOLUÇÃO:');
        console.error('   1. Verifique se o PostgreSQL 18 está rodando');
        console.error('   2. Verifique se a porta está correta no .env');
      } else {
        console.error(`   Código: ${error.original.code}`);
        console.error(`   Mensagem: ${error.original.message}`);
      }
    } else {
      console.error(error.message);
    }
    
    process.exit(1);
  }
};

testConnection();

