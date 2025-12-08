const { Usuario } = require('../models');
const { Op } = require('sequelize');

// Listar todos os usuários (apenas ADMIN)
const listarUsuarios = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { nome_completo: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { cpf: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows } = await Usuario.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        usuarios: rows.map(u => u.toJSON()),
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao listar usuários',
      error: error.message
    });
  }
};

// Obter detalhes de um usuário específico (apenas ADMIN)
const obterUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      data: {
        usuario: usuario.toJSON()
      }
    });
  } catch (error) {
    console.error('Erro ao obter usuário:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao obter usuário',
      error: error.message
    });
  }
};

// Atualizar role de um usuário (apenas ADMIN)
const atualizarRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['USER', 'ADMIN'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Role inválida. Deve ser USER ou ADMIN'
      });
    }

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }

    usuario.role = role;
    await usuario.save();

    res.json({
      success: true,
      message: 'Role atualizada com sucesso',
      data: {
        usuario: usuario.toJSON()
      }
    });
  } catch (error) {
    console.error('Erro ao atualizar role:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao atualizar role',
      error: error.message
    });
  }
};

// Deletar usuário (apenas ADMIN)
const deletarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    // Não permitir deletar a si mesmo
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Você não pode deletar sua própria conta'
      });
    }

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }

    await usuario.destroy();

    res.json({
      success: true,
      message: 'Usuário deletado com sucesso'
    });
  } catch (error) {
    console.error('Erro ao deletar usuário:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar usuário',
      error: error.message
    });
  }
};

// Estatísticas gerais (apenas ADMIN)
const obterEstatisticas = async (req, res) => {
  try {
    const totalUsuarios = await Usuario.count();
    const totalAdmins = await Usuario.count({ where: { role: 'ADMIN' } });
    const totalUsers = await Usuario.count({ where: { role: 'USER' } });

    res.json({
      success: true,
      data: {
        totalUsuarios,
        totalAdmins,
        totalUsers
      }
    });
  } catch (error) {
    console.error('Erro ao obter estatísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao obter estatísticas',
      error: error.message
    });
  }
};

// Cadastros por período (dia, semana, mês)
const cadastrosPorPeriodo = async (req, res) => {
  try {
    const { periodo } = req.params;
    const { Sequelize } = require('sequelize');
    const { Op } = Sequelize;

    const now = new Date();
    let startDate = new Date();
    let groupByFunction;
    let dateFormat;

    switch (periodo) {
      case 'dia':
        // Últimos 30 dias
        startDate.setDate(now.getDate() - 30);
        groupByFunction = Sequelize.fn('DATE_TRUNC', 'day', Sequelize.col('created_at'));
        dateFormat = 'DD/MM';
        break;
      case 'semana':
        // Últimas 12 semanas
        startDate.setDate(now.getDate() - 84);
        groupByFunction = Sequelize.fn('DATE_TRUNC', 'week', Sequelize.col('created_at'));
        dateFormat = 'week';
        break;
      case 'mes':
        // Últimos 12 meses
        startDate.setMonth(now.getMonth() - 12);
        groupByFunction = Sequelize.fn('DATE_TRUNC', 'month', Sequelize.col('created_at'));
        dateFormat = 'MM/YYYY';
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Período inválido. Use: dia, semana ou mes'
        });
    }

    const cadastros = await Usuario.findAll({
      where: {
        created_at: {
          [Op.gte]: startDate
        }
      },
      attributes: [
        [groupByFunction, 'periodo'],
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'quantidade']
      ],
      group: [Sequelize.literal('periodo')],
      order: [[Sequelize.literal('periodo'), 'ASC']],
      raw: true
    });

    // Formatar dados para o gráfico
    const dadosFormatados = cadastros.map(item => {
      const periodoDate = new Date(item.periodo);
      let label = '';

      if (periodo === 'dia') {
        label = periodoDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
      } else if (periodo === 'semana') {
        const inicioSemana = new Date(periodoDate);
        const fimSemana = new Date(periodoDate);
        fimSemana.setDate(fimSemana.getDate() + 6);
        label = `${inicioSemana.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} - ${fimSemana.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}`;
      } else {
        label = periodoDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
      }

      return {
        periodo: label,
        quantidade: parseInt(item.quantidade) || 0
      };
    });

    res.json({
      success: true,
      data: dadosFormatados
    });
  } catch (error) {
    console.error('Erro ao obter cadastros por período:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao obter cadastros por período',
      error: error.message
    });
  }
};

module.exports = {
  listarUsuarios,
  obterUsuario,
  atualizarRole,
  deletarUsuario,
  obterEstatisticas,
  cadastrosPorPeriodo
};

