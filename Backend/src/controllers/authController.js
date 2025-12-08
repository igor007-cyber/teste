const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

// Gerar token JWT
const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET não configurado no arquivo .env');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h'
  });
};

// Cadastro de usuário
const cadastrar = async (req, res) => {
  try {
    const { nomeCompleto, email, celular, cidade, estado, dataNascimento, cpf, senha } = req.body;

    // Verificar se email já existe
    const emailExiste = await Usuario.findOne({ where: { email } });
    if (emailExiste) {
      return res.status(409).json({
        success: false,
        message: 'Este email já está cadastrado'
      });
    }

    // Verificar se CPF já existe
    const cpfExiste = await Usuario.findOne({ where: { cpf } });
    if (cpfExiste) {
      return res.status(409).json({
        success: false,
        message: 'Este CPF já está cadastrado'
      });
    }

    // Criar usuário (role padrão é USER, apenas admins autenticados podem criar outros admins)
    // No cadastro público, sempre será USER
    const role = req.user && req.user.role === 'ADMIN' && req.body.role === 'ADMIN' ? 'ADMIN' : 'USER';
    
    const usuario = await Usuario.create({
      nome_completo: nomeCompleto,
      email,
      celular: celular || null,
      cidade: cidade || null,
      estado: estado || null,
      data_nascimento: dataNascimento,
      cpf,
      senha,
      role
    });

    // Gerar token
    const token = generateToken(usuario.id);

    res.status(201).json({
      success: true,
      message: 'Usuário cadastrado com sucesso',
      data: {
        usuario: usuario.toJSON(),
        token
      }
    });
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao cadastrar usuário',
      error: error.message
    });
  }
};

// Login de usuário
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuário por email
    const usuario = await Usuario.findOne({ where: { email } });
    
    if (!usuario) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha incorretos'
      });
    }

    // Verificar senha
    const senhaValida = await usuario.comparePassword(password);
    
    if (!senhaValida) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha incorretos'
      });
    }

    // Gerar token
    let token;
    try {
      token = generateToken(usuario.id);
    } catch (tokenError) {
      console.error('Erro ao gerar token:', tokenError);
      return res.status(500).json({
        success: false,
        message: 'Erro ao gerar token de autenticação',
        error: process.env.NODE_ENV === 'development' ? tokenError.message : undefined
      });
    }

    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      data: {
        usuario: usuario.toJSON(),
        token
      }
    });
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Erro ao fazer login',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Erro interno do servidor'
    });
  }
};

// Obter perfil do usuário autenticado
const getPerfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.user.id);
    
    res.json({
      success: true,
      data: {
        usuario: usuario.toJSON()
      }
    });
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar perfil',
      error: error.message
    });
  }
};

module.exports = {
  cadastrar,
  login,
  getPerfil
};

