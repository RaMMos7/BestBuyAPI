const db = require("../config/db.js"); // Importa a configuração do banco de dados

const Produtos = db.sequelize.define("produtos", {
    nome: {
        type: db.Sequelize.STRING,  // Tipo STRING   
        allowNull: false // Não pode ser nulo
    },
    preco: {
        type: db.Sequelize.DOUBLE,
        allowNull: false
    },
    descricao: {
        type: db.Sequelize.TEXT,
        allowNull: true
    },

})

Produtos.sync({force: false}) // Sincroniza o modelo com o banco de dados
module.exports = Produtos; // Correto

