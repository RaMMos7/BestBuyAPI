const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || "BESTBUY_CHAVE_SECRETA_2024";

// Rota de Login
router.post("/login", async (req, res) => {
    try {
        const usuario = await Usuario.findOne({ where: { email: req.body.email } });
        if (!usuario) return res.status(404).send("Usuário não encontrado.");

        const senhaValida = await bcrypt.compare(req.body.senha, usuario.senha);
        if (!senhaValida) return res.status(401).send("Senha inválida.");

        const token = jwt.sign({ id: usuario.id }, SECRET, { expiresIn: '24h' });
        res.json({ auth: true, token: token });
    } catch (erro) {
        res.status(500).send("Erro no servidor.");
    }
});

// Rota de Registro
router.post("/registro", async (req, res) => {
    try {
        const senhaHash = await bcrypt.hash(req.body.senha, 10);
        await Usuario.create({
            nome: req.body.nome,
            email: req.body.email,
            senha: senhaHash
        });
        res.send("Usuário registrado com sucesso!");
    } catch (erro) {
        res.status(500).send("Erro ao registrar.");
    }
});

module.exports = router;