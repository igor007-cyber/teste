# 🔧 Solução para Erro 500 no Login

## ✅ Problema Identificado

O erro 500 (Internal Server Error) ao fazer login pode ter várias causas. Já verificamos:

1. ✅ **Variáveis de ambiente**: Todas configuradas corretamente
2. ✅ **Banco de dados**: Conectado e funcionando
3. ✅ **Usuário admin**: Existe e senha está correta
4. ✅ **Comparação de senha**: Funcionando corretamente

## 🔍 Possíveis Causas Restantes

### 1. **JWT_SECRET não está sendo lido corretamente**
- Verifique se o arquivo `.env` está na pasta `Backend/`
- Verifique se não há espaços extras na variável
- Reinicie o servidor após alterar o `.env`

### 2. **Servidor não está rodando**
- Certifique-se de que o servidor backend está rodando na porta 3001
- Execute: `cd Backend && npm run dev`

### 3. **Erro na geração do token JWT**
- O código agora tem tratamento de erro melhorado
- Verifique os logs do servidor para ver o erro específico

## 🚀 Como Resolver

### Passo 1: Verificar se o servidor está rodando
```bash
cd Backend
npm run dev
```

Você deve ver:
```
🚀 Servidor rodando na porta 3001
📡 Ambiente: development
🌐 API disponível em: http://localhost:3001/api
```

### Passo 2: Verificar variáveis de ambiente
```bash
cd Backend
npm run check-env
```

### Passo 3: Testar login diretamente
```bash
cd Backend
node src/scripts/testLogin.js
```

### Passo 4: Verificar logs do servidor
Quando você tentar fazer login, verifique o console do servidor. Ele mostrará o erro específico.

## 📝 Exemplo de .env correto

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=soumaisadventure
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_SSL=false
JWT_SECRET=seu_jwt_secret_super_seguro_aqui_minimo_32_caracteres
PORT=3001
FRONTEND_URL=http://localhost:5173
```

## ⚠️ Importante

- O `JWT_SECRET` deve ser uma string longa e segura (mínimo 32 caracteres recomendado)
- Após alterar o `.env`, **sempre reinicie o servidor**
- Verifique se não há espaços ou caracteres especiais no `JWT_SECRET`

## 🔍 Debug

Se o problema persistir:

1. Abra o console do navegador (F12)
2. Veja a mensagem de erro completa
3. Verifique os logs do servidor backend
4. O erro agora deve mostrar mais detalhes no modo development

## 📞 Próximos Passos

Se ainda houver erro 500:
1. Copie a mensagem de erro completa do console do servidor
2. Verifique se o servidor está realmente rodando
3. Teste a rota diretamente com Postman ou curl:
   ```bash
   curl -X POST http://localhost:3001/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@soumaisadventure.com","password":"admin123"}'
   ```

