const db = require("../config/db.js");

const Usuario = db.sequelize.define("usuarios", {
    nome: {
        type: db.Sequelize.STRING,
        allowNull: false
    },
    email: {
        type: db.Sequelize.STRING,
        allowNull: false,
        unique: true // Garante que não existam dois e-mails iguais
    },
    senha: {
        type: db.Sequelize.STRING,
        allowNull: false
    }
});

Usuario.sync({ force: false });
module.exports = Usuario;