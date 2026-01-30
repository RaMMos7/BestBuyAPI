const { Op } = require("sequelize");
const Produtos = require('../models/Produtos.js');

// LISTAR (Com suporte a busca)
exports.listarTodos = async (req, res) => {
    try {
        const { busca } = req.query;
        let filtro = {};

        if (busca) {
            filtro = {
                where: {
                    nome: { [Op.like]: `%${busca}%` }
                }
            };
        }

        const produtos = await Produtos.findAll(filtro);
        res.json({ produtos });
    } catch (err) {
        res.status(500).send("Erro ao buscar produtos.");
    }
};

// CRIAR
exports.criar = async (req, res) => {
    try {
        await Produtos.create(req.body);
        res.send("Produto cadastrado!");
    } catch (err) {
        res.status(500).send("Erro ao cadastrar.");
    }
};

// EXCLUIR
exports.excluir = async (req, res) => {
    try {
        await Produtos.destroy({ where: { id: req.params.id } });
        res.send("Produto excluído com sucesso!");
    } catch (err) {
        res.status(500).send("Erro ao excluir produto.");
    }
};

// EDITAR
exports.editar = async (req, res) => {
    try {
        await Produtos.update(req.body, { where: { id: req.params.id } });
        res.send("Produto atualizado com sucesso!");
    } catch (err) {
        res.status(500).send("Erro ao atualizar produto.");
    }
};