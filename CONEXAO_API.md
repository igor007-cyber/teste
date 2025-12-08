# 🔌 Conexão Frontend ↔ Backend - Guia Completo

## ✅ O que foi implementado:

### 1. **API Service (`src/service/api.ts`)**
- ✅ Configuração da URL base da API
- ✅ Função genérica `request()` com suporte a JWT
- ✅ Tratamento de erros de validação
- ✅ API de Autenticação (`authAPI`):
  - `cadastro()` - Remove `confirmarSenha` antes de enviar
  - `login()` - Envia email e password
  - `getPerfil()` - Busca perfil do usuário
- ✅ API de Admin (`adminAPI`):
  - `getUsuarios()` - Lista usuários com paginação e busca
  - `getEstatisticas()` - Estatísticas gerais
  - `getCadastrosPorPeriodo()` - Dados para gráficos

### 2. **Tela de Login (`src/screens/Login.tsx`)**
- ✅ Integrado com `authAPI.login()`
- ✅ Salva token e dados do usuário no localStorage
- ✅ Redirecionamento automático:
  - ADMIN → `/dashboard`
  - USER → `/` (home)
- ✅ Tratamento de erros com mensagens
- ✅ Loading state durante login

### 3. **Tela de Cadastro (`src/screens/Cadastro.tsx`)**
- ✅ Integrado com `authAPI.cadastro()`
- ✅ Remove `confirmarSenha` antes de enviar
- ✅ Validação de senhas no frontend
- ✅ Salva token e dados do usuário no localStorage
- ✅ Redirecionamento automático por role
- ✅ Tratamento de erros

### 4. **Dashboard (`src/screens/Dashboard.tsx`)**
- ✅ Verificação de autenticação e role ADMIN
- ✅ Integrado com `adminAPI.getCadastrosPorPeriodo()`
- ✅ Integrado com `adminAPI.getUsuarios()`
- ✅ Tratamento de erros
- ✅ Logout funcional

### 5. **Backend (`Backend/src/server.js`)**
- ✅ CORS configurado para aceitar requisições do frontend
- ✅ Porta padrão: 3001
- ✅ Rotas em `/api`

## 📋 Configuração Necessária:

### 1. Criar arquivo `.env` na raiz do projeto (frontend):
```env
VITE_API_URL=http://localhost:3001/api
```

### 2. Verificar `.env` do Backend:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=soumaisadventure
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_SSL=false
JWT_SECRET=seu_jwt_secret_aqui
PORT=3001
FRONTEND_URL=http://localhost:5173
```

## 🚀 Como Testar:

### 1. Iniciar o Backend:
```bash
cd Backend
npm run dev
```

### 2. Iniciar o Frontend (em outro terminal):
```bash
npm run dev
```

### 3. Testar Login Admin:
- Email: `admin@soumaisadventure.com`
- Senha: `admin123`
- Deve redirecionar para `/dashboard`

### 4. Testar Cadastro de Usuário:
- Preencher formulário completo
- Deve criar usuário com role `USER`
- Deve redirecionar para `/` (home)

### 5. Testar Dashboard:
- Fazer login como admin
- Verificar gráficos de cadastros
- Verificar lista de clientes
- Testar busca e paginação

## 🔍 Endpoints Disponíveis:

### Autenticação:
- `POST /api/auth/cadastro` - Cadastrar usuário
- `POST /api/auth/login` - Fazer login
- `GET /api/auth/perfil` - Obter perfil (requer autenticação)

### Admin (requer autenticação + role ADMIN):
- `GET /api/admin/usuarios` - Listar usuários (com paginação e busca)
- `GET /api/admin/usuarios/:id` - Obter usuário específico
- `PUT /api/admin/usuarios/:id/role` - Atualizar role
- `DELETE /api/admin/usuarios/:id` - Deletar usuário
- `GET /api/admin/estatisticas` - Estatísticas gerais
- `GET /api/admin/cadastros/:periodo` - Cadastros por período (dia/semana/mes)

## ⚠️ Observações:

1. **Formato de Dados**: O backend retorna dados em `snake_case` (nome_completo, data_nascimento, etc). O frontend está preparado para isso.

2. **Token JWT**: O token é salvo no `localStorage` e enviado automaticamente em todas as requisições autenticadas.

3. **Validação**: O backend valida os dados antes de processar. Erros de validação são retornados e exibidos no frontend.

4. **CORS**: O backend está configurado para aceitar requisições do frontend em `http://localhost:5173`.

5. **Proteção de Rotas**: O Dashboard verifica se o usuário é ADMIN antes de permitir acesso.

## 🐛 Troubleshooting:

### Erro de CORS:
- Verificar se `FRONTEND_URL` no `.env` do backend está correto
- Verificar se o frontend está rodando na porta 5173

### Erro 401 (Não autorizado):
- Verificar se o token está sendo enviado
- Verificar se o token não expirou
- Fazer logout e login novamente

### Erro 403 (Forbidden):
- Verificar se o usuário tem role ADMIN para acessar rotas de admin

### Erro de conexão:
- Verificar se o backend está rodando na porta 3001
- Verificar se a URL no `.env` do frontend está correta

