const { Usuario } = require('../models');

// Atualizar perfil do usuário (próprio perfil)
const atualizarPerfil = async (req, res) => {
  try {
    const { nomeCompleto, dataNascimento } = req.body;
    const usuario = await Usuario.findByPk(req.user.id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }

    if (nomeCompleto) {
      usuario.nome_completo = nomeCompleto;
    }
    if (dataNascimento) {
      usuario.data_nascimento = dataNascimento;
    }

    await usuario.save();

    res.json({
      success: true,
      message: 'Perfil atualizado com sucesso',
      data: {
        usuario: usuario.toJSON()
      }
    });
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao atualizar perfil',
      error: error.message
    });
  }
};

// Alterar senha do usuário
const alterarSenha = async (req, res) => {
  try {
    const { senhaAtual, novaSenha } = req.body;

    if (!senhaAtual || !novaSenha) {
      return res.status(400).json({
        success: false,
        message: 'Senha atual e nova senha são obrigatórias'
      });
    }

    if (novaSenha.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'A nova senha deve ter no mínimo 6 caracteres'
      });
    }

    const usuario = await Usuario.findByPk(req.user.id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }

    // Verificar senha atual
    const senhaValida = await usuario.comparePassword(senhaAtual);
    if (!senhaValida) {
      return res.status(401).json({
        success: false,
        message: 'Senha atual incorreta'
      });
    }

    // Atualizar senha
    usuario.senha = novaSenha;
    await usuario.save();

    res.json({
      success: true,
      message: 'Senha alterada com sucesso'
    });
  } catch (error) {
    console.error('Erro ao alterar senha:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao alterar senha',
      error: error.message
    });
  }
};

module.exports = {
  atualizarPerfil,
  alterarSenha
};

