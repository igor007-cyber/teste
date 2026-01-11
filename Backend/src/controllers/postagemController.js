const { Postagem, Parada, Midia } = require('../models');
const { Op } = require('sequelize');

// Listar todas as postagens
const listarPostagens = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', importante } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { titulo: { [Op.iLike]: `%${search}%` } },
        { observacoes: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (importante !== undefined) {
      where.importante = importante === 'true';
    }

    const { count, rows } = await Postagem.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['data_inicio', 'DESC']],
      include: [
        {
          model: Parada,
          as: 'paradas',
          required: false,
          order: [['ordem', 'ASC']]
        },
        {
          model: Midia,
          as: 'midias',
          required: false,
          order: [['ordem', 'ASC']]
        }
      ]
    });

    res.json({
      success: true,
      data: {
        postagens: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    console.error('Erro ao listar postagens:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao listar postagens',
      error: error.message
    });
  }
};

// Obter uma postagem específica
const obterPostagem = async (req, res) => {
  try {
    const { id } = req.params;
    const postagem = await Postagem.findByPk(id, {
      include: [
        {
          model: Parada,
          as: 'paradas',
          required: false,
          order: [['ordem', 'ASC']]
        },
        {
          model: Midia,
          as: 'midias',
          required: false,
          order: [['ordem', 'ASC']]
        }
      ]
    });

    if (!postagem) {
      return res.status(404).json({
        success: false,
        message: 'Postagem não encontrada'
      });
    }

    res.json({
      success: true,
      data: {
        postagem
      }
    });
  } catch (error) {
    console.error('Erro ao obter postagem:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao obter postagem',
      error: error.message
    });
  }
};

// Criar nova postagem
const criarPostagem = async (req, res) => {
  try {
    const { titulo, data_inicio, data_fim, observacoes, valor, importante, paradas, midias } = req.body;

    // Validar datas
    if (new Date(data_fim) < new Date(data_inicio)) {
      return res.status(400).json({
        success: false,
        message: 'A data de fim deve ser posterior à data de início'
      });
    }

    // Criar postagem
    const postagem = await Postagem.create({
      titulo,
      data_inicio,
      data_fim,
      observacoes,
      valor: valor ? parseFloat(valor) : null,
      importante: importante || false
    });

    // Criar paradas se fornecidas
    if (paradas && Array.isArray(paradas)) {
      const paradasData = paradas.map((parada, index) => ({
        postagem_id: postagem.id,
        nome: parada.nome,
        descricao: parada.descricao || null,
        ordem: parada.ordem !== undefined ? parada.ordem : index
      }));
      await Parada.bulkCreate(paradasData);
    }

    // Criar mídias se fornecidas
    if (midias && Array.isArray(midias)) {
      const midiasData = midias.map((midia, index) => ({
        postagem_id: postagem.id,
        url: midia.url,
        tipo: midia.tipo || 'foto',
        ordem: midia.ordem !== undefined ? midia.ordem : index
      }));
      await Midia.bulkCreate(midiasData);
    }

    // Buscar postagem completa com relacionamentos
    const postagemCompleta = await Postagem.findByPk(postagem.id, {
      include: [
        {
          model: Parada,
          as: 'paradas',
          required: false,
          order: [['ordem', 'ASC']]
        },
        {
          model: Midia,
          as: 'midias',
          required: false,
          order: [['ordem', 'ASC']]
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Postagem criada com sucesso',
      data: {
        postagem: postagemCompleta
      }
    });
  } catch (error) {
    console.error('Erro ao criar postagem:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao criar postagem',
      error: error.message
    });
  }
};

// Atualizar postagem
const atualizarPostagem = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, data_inicio, data_fim, observacoes, valor, importante, paradas, midias } = req.body;

    const postagem = await Postagem.findByPk(id);

    if (!postagem) {
      return res.status(404).json({
        success: false,
        message: 'Postagem não encontrada'
      });
    }

    // Validar datas se ambas forem fornecidas
    if (data_inicio && data_fim && new Date(data_fim) < new Date(data_inicio)) {
      return res.status(400).json({
        success: false,
        message: 'A data de fim deve ser posterior à data de início'
      });
    }

    // Atualizar campos
    if (titulo !== undefined) postagem.titulo = titulo;
    if (data_inicio !== undefined) postagem.data_inicio = data_inicio;
    if (data_fim !== undefined) postagem.data_fim = data_fim;
    if (observacoes !== undefined) postagem.observacoes = observacoes;
    if (valor !== undefined) postagem.valor = valor ? parseFloat(valor) : null;
    if (importante !== undefined) postagem.importante = importante;

    await postagem.save();

    // Atualizar paradas se fornecidas
    if (paradas !== undefined) {
      // Deletar paradas existentes
      await Parada.destroy({ where: { postagem_id: id } });
      
      // Criar novas paradas
      if (Array.isArray(paradas) && paradas.length > 0) {
        const paradasData = paradas.map((parada, index) => ({
          postagem_id: id,
          nome: parada.nome,
          descricao: parada.descricao || null,
          ordem: parada.ordem !== undefined ? parada.ordem : index
        }));
        await Parada.bulkCreate(paradasData);
      }
    }

    // Atualizar mídias se fornecidas
    if (midias !== undefined) {
      // Deletar mídias existentes
      await Midia.destroy({ where: { postagem_id: id } });
      
      // Criar novas mídias
      if (Array.isArray(midias) && midias.length > 0) {
        const midiasData = midias.map((midia, index) => ({
          postagem_id: id,
          url: midia.url,
          tipo: midia.tipo || 'foto',
          ordem: midia.ordem !== undefined ? midia.ordem : index
        }));
        await Midia.bulkCreate(midiasData);
      }
    }

    // Buscar postagem completa com relacionamentos
    const postagemCompleta = await Postagem.findByPk(id, {
      include: [
        {
          model: Parada,
          as: 'paradas',
          required: false,
          order: [['ordem', 'ASC']]
        },
        {
          model: Midia,
          as: 'midias',
          required: false,
          order: [['ordem', 'ASC']]
        }
      ]
    });

    res.json({
      success: true,
      message: 'Postagem atualizada com sucesso',
      data: {
        postagem: postagemCompleta
      }
    });
  } catch (error) {
    console.error('Erro ao atualizar postagem:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao atualizar postagem',
      error: error.message
    });
  }
};

// Deletar postagem
const deletarPostagem = async (req, res) => {
  try {
    const { id } = req.params;

    const postagem = await Postagem.findByPk(id);

    if (!postagem) {
      return res.status(404).json({
        success: false,
        message: 'Postagem não encontrada'
      });
    }

    // As paradas e mídias serão deletadas automaticamente devido ao CASCADE
    await postagem.destroy();

    res.json({
      success: true,
      message: 'Postagem deletada com sucesso'
    });
  } catch (error) {
    console.error('Erro ao deletar postagem:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar postagem',
      error: error.message
    });
  }
};

module.exports = {
  listarPostagens,
  obterPostagem,
  criarPostagem,
  atualizarPostagem,
  deletarPostagem
};

