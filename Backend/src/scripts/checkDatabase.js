require('dotenv').config();
const { sequelize } = require('../config/database');

const checkDatabase = async () => {
  try {
    console.log('🔄 Conectando ao banco de dados...');
    await sequelize.authenticate();
    console.log('✅ Conexão estabelecida com sucesso!');

    // Verificar se a tabela usuarios existe
    const [results] = await sequelize.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'usuarios'
      );
    `);

    const tableExists = results[0].exists;

    if (tableExists) {
      console.log('✅ Tabela "usuarios" já existe!');
      
      // Contar registros
      const [count] = await sequelize.query('SELECT COUNT(*) as total FROM usuarios');
      console.log(`📊 Total de usuários cadastrados: ${count[0].total}`);
      
      // Verificar estrutura da tabela
      const [columns] = await sequelize.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = 'usuarios'
        ORDER BY ordinal_position;
      `);
      
      console.log('\n📋 Estrutura da tabela usuarios:');
      columns.forEach(col => {
        console.log(`   - ${col.column_name} (${col.data_type}) ${col.is_nullable === 'NO' ? '[NOT NULL]' : ''}`);
      });
    } else {
      console.log('⚠️  Tabela "usuarios" não existe!');
      console.log('💡 Execute: npm run sync-db para criar as tabelas');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao verificar banco de dados:', error);
    process.exit(1);
  }
};

checkDatabase();

