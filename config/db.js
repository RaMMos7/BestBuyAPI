require("dotenv").config(); // Carrega as variáveis de ambiente primeiro
const Sequelize = require("sequelize");
const mysql2 = require("mysql2"); // Importando como mysql2 para ficar claro

const sequelize = new Sequelize(
    process.env.MYSQLDATABASE,
    process.env.MYSQLUSER,
    process.env.MYSQLPASSWORD,
    {
        host: process.env.MYSQLHOST,
        port: process.env.MYSQLPORT,
        dialect: "mysql",
        dialectModule: mysql2, // Agora o nome coincide com a constante lá de cima
        logging: false,
        pool: {
            max: 5,
            min: 0,
            idle: 30000,
            acquire: 60000
        }
    }
);

// Verificação de conexão
(async () => {
    try {
        await sequelize.authenticate();
        console.log("Conectado com sucesso ao MySQL!");
    } catch (error) {
        console.error("Falha ao se conectar: ", error);
    }
})();

module.exports = {
    Sequelize,
    sequelize
};