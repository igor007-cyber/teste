# Backend SouMaisAdventure

Backend API desenvolvido com Node.js, Express e Sequelize.

## 📋 Pré-requisitos

- Node.js (v16 ou superior)
- PostgreSQL (v12 ou superior) - **Testado com PostgreSQL 18**
- npm ou yarn

## 🚀 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Configure o arquivo `.env`:
```bash
cp .env.example .env
```

3. Edite o arquivo `.env` com suas configurações de banco de dados:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=soumaisadventure
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_SSL=false
JWT_SECRET=seu_jwt_secret_aqui
```

4. **Teste a conexão com o banco de dados:**
```bash
npm run test-connection
```

Este comando verifica se:
- As configurações do `.env` estão corretas
- A conexão com o PostgreSQL está funcionando
- O banco de dados existe
- A senha está correta

**⚠️ Se houver erro de autenticação (código 28P01):**
- O PostgreSQL 18 usa SCRAM-SHA-256 por padrão
- Altere a senha do usuário `postgres` no PostgreSQL:
  ```sql
  ALTER USER postgres WITH PASSWORD 'sua_nova_senha';
  ```
- Atualize o arquivo `.env` com a nova senha em `DB_PASSWORD`

5. Crie o banco de dados PostgreSQL (se ainda não existir):
```sql
CREATE DATABASE soumaisadventure;
```

Ou usando o psql:
```bash
psql -U postgres
CREATE DATABASE soumaisadventure;
\q
```

6. Sincronize o banco de dados (criar tabelas):
```bash
npm run sync-db
```

Este comando irá criar todas as tabelas necessárias no PostgreSQL.

## 🏃 Executando

### Modo desenvolvimento (com nodemon):
```bash
npm run dev
```

### Modo produção:
```bash
npm start
```

## 📁 Estrutura do Projeto

```
Backend/
├── src/
│   ├── config/
│   │   └── database.js          # Configuração do Sequelize
│   ├── controllers/
│   │   └── authController.js    # Lógica de autenticação
│   ├── middlewares/
│   │   ├── auth.js              # Middleware de autenticação JWT
│   │   ├── errorHandler.js      # Tratamento de erros
│   │   └── validator.js          # Validação de dados
│   ├── models/
│   │   ├── Usuario.js           # Model de Usuário
│   │   └── index.js             # Exportação dos models
│   ├── routes/
│   │   ├── authRoutes.js        # Rotas de autenticação
│   │   └── index.js             # Rotas principais
│   └── server.js                # Arquivo principal
├── .env.example                 # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json
└── README.md
```

## 🔌 Endpoints da API

### Autenticação

#### POST `/api/auth/cadastro`
Cadastrar novo usuário (padrão: USER)

**Body:**
```json
{
  "nomeCompleto": "João Silva",
  "email": "joao@email.com",
  "dataNascimento": "1990-01-01",
  "cpf": "123.456.789-00",
  "senha": "senha123",
  "confirmarSenha": "senha123"
}
```

#### POST `/api/auth/login`
Fazer login (retorna token e role do usuário)

**Body:**
```json
{
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "usuario": {
      "id": 1,
      "nome_completo": "João Silva",
      "email": "joao@email.com",
      "role": "USER"
    },
    "token": "jwt_token_aqui"
  }
}
```

### Rotas de Usuário (USER e ADMIN)

#### GET `/api/auth/perfil`
Obter perfil do usuário autenticado

**Headers:**
```
Authorization: Bearer {token}
```

#### PUT `/api/auth/perfil`
Atualizar perfil do usuário

**Headers:**
```
Authorization: Bearer {token}
```

**Body:**
```json
{
  "nomeCompleto": "João Silva Santos",
  "dataNascimento": "1990-01-01"
}
```

#### PUT `/api/auth/alterar-senha`
Alterar senha do usuário

**Headers:**
```
Authorization: Bearer {token}
```

**Body:**
```json
{
  "senhaAtual": "senha123",
  "novaSenha": "novaSenha123"
}
```

### Rotas de Administração (Apenas ADMIN)

#### GET `/api/admin/usuarios`
Listar todos os usuários (com paginação e busca)

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Query Params:**
- `page` - Página (padrão: 1)
- `limit` - Itens por página (padrão: 10)
- `search` - Buscar por nome, email ou CPF

#### GET `/api/admin/usuarios/:id`
Obter detalhes de um usuário específico

**Headers:**
```
Authorization: Bearer {admin_token}
```

#### PUT `/api/admin/usuarios/:id/role`
Atualizar role de um usuário

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "role": "ADMIN"
}
```

#### DELETE `/api/admin/usuarios/:id`
Deletar um usuário

**Headers:**
```
Authorization: Bearer {admin_token}
```

#### GET `/api/admin/estatisticas`
Obter estatísticas gerais

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsuarios": 100,
    "totalAdmins": 5,
    "totalUsers": 95
  }
}
```

## 🔐 Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. Após fazer login ou cadastro, você receberá um token que deve ser enviado no header `Authorization`:

```
Authorization: Bearer seu_token_aqui
```

## 📝 Variáveis de Ambiente

- `PORT` - Porta do servidor (padrão: 3001)
- `DB_HOST` - Host do banco de dados
- `DB_PORT` - Porta do banco de dados
- `DB_NAME` - Nome do banco de dados
- `DB_USER` - Usuário do banco de dados
- `DB_PASSWORD` - Senha do banco de dados
- `JWT_SECRET` - Chave secreta para JWT
- `JWT_EXPIRES_IN` - Tempo de expiração do token (padrão: 1h)
- `NODE_ENV` - Ambiente (development/production)

## 🛠️ Tecnologias

- **Express** - Framework web
- **Sequelize** - ORM para PostgreSQL
- **pg** - Driver do PostgreSQL
- **pg-hstore** - Serialização de dados para PostgreSQL
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **express-validator** - Validação de dados
- **CORS** - Controle de acesso

