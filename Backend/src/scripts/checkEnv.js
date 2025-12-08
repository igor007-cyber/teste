require('dotenv').config();

console.log('🔍 Verificando variáveis de ambiente...\n');

const requiredVars = {
  'JWT_SECRET': 'Chave secreta para JWT (obrigatório)',
  'DB_NAME': 'Nome do banco de dados (obrigatório)',
  'DB_USER': 'Usuário do banco de dados (obrigatório)',
  'DB_PASSWORD': 'Senha do banco de dados (obrigatório)',
  'DB_HOST': 'Host do banco de dados (opcional, padrão: localhost)',
  'DB_PORT': 'Porta do banco de dados (opcional, padrão: 5432)',
  'PORT': 'Porta do servidor (opcional, padrão: 3001)',
  'FRONTEND_URL': 'URL do frontend para CORS (opcional, padrão: http://localhost:5173)'
};

let hasErrors = false;

Object.keys(requiredVars).forEach(varName => {
  const value = process.env[varName];
  const isRequired = ['JWT_SECRET', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'].includes(varName);
  
  if (!value && isRequired) {
    console.error(`❌ ${varName}: NÃO CONFIGURADO (OBRIGATÓRIO)`);
    console.error(`   ${requiredVars[varName]}\n`);
    hasErrors = true;
  } else if (!value) {
    console.log(`⚠️  ${varName}: não configurado (opcional)`);
    console.log(`   ${requiredVars[varName]}\n`);
  } else {
    // Ocultar valores sensíveis
    const displayValue = varName.includes('SECRET') || varName.includes('PASSWORD') 
      ? '***' + value.slice(-3) 
      : value;
    console.log(`✅ ${varName}: ${displayValue}`);
  }
});

if (hasErrors) {
  console.error('\n❌ Configure as variáveis obrigatórias no arquivo .env');
  console.error('💡 Exemplo de .env:');
  console.error(`
DB_HOST=localhost
DB_PORT=5432
DB_NAME=soumaisadventure
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_SSL=false
JWT_SECRET=seu_jwt_secret_super_seguro_aqui
PORT=3001
FRONTEND_URL=http://localhost:5173
  `);
  process.exit(1);
} else {
  console.log('\n✅ Todas as variáveis obrigatórias estão configuradas!');
  process.exit(0);
}

