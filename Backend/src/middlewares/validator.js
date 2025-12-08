const { body, validationResult } = require('express-validator');

// Middleware para processar resultados da validação
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Erro de validação',
      errors: errors.array()
    });
  }
  next();
};

// Validações para cadastro de usuário
const validateCadastro = [
  body('nomeCompleto')
    .trim()
    .notEmpty().withMessage('Nome completo é obrigatório')
    .isLength({ min: 3, max: 255 }).withMessage('Nome deve ter entre 3 e 255 caracteres'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email é obrigatório')
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
  
  body('celular')
    .optional()
    .trim()
    .matches(/^\(\d{2}\) \d{5}-\d{4}$/).withMessage('Celular deve estar no formato (00) 00000-0000'),
  
  body('cidade')
    .optional()
    .trim()
    .isLength({ max: 255 }).withMessage('Cidade deve ter no máximo 255 caracteres'),
  
  body('estado')
    .optional()
    .trim()
    .isLength({ min: 2, max: 2 }).withMessage('Estado deve ter 2 caracteres'),
  
  body('dataNascimento')
    .notEmpty().withMessage('Data de nascimento é obrigatória')
    .isISO8601().withMessage('Data de nascimento inválida'),
  
  body('cpf')
    .trim()
    .notEmpty().withMessage('CPF é obrigatório')
    .matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/).withMessage('CPF deve estar no formato 000.000.000-00'),
  
  body('senha')
    .notEmpty().withMessage('Senha é obrigatória')
    .isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres'),
  
  body('confirmarSenha')
    .notEmpty().withMessage('Confirmação de senha é obrigatória')
    .custom((value, { req }) => {
      if (value !== req.body.senha) {
        throw new Error('As senhas não coincidem');
      }
      return true;
    }),
  
  // Role é opcional no cadastro, padrão será USER
  body('role')
    .optional()
    .isIn(['USER', 'ADMIN']).withMessage('Role deve ser USER ou ADMIN'),
  
  handleValidationErrors
];

// Validações para login
const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email é obrigatório')
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Senha é obrigatória'),
  
  handleValidationErrors
];

module.exports = {
  validateCadastro,
  validateLogin,
  handleValidationErrors
};

