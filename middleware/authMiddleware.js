const jwt = require('jsonwebtoken');
const SECRET = "BESTBUY_CHAVE_SECRETA_2024";

function verificarToken(req, res, next) {
    const token = req.headers['x-access-token'];
    if (!token) return res.status(401).send("Acesso negado.");

    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) return res.status(500).send("Sessão expirada.");
        req.userId = decoded.id;
        next();
    });
}

module.exports = verificarToken;