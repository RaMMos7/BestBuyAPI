const Usuario = require('./models/Usuario.js');
const bcrypt = require('bcryptjs');

async function criarAdmin() {
    const senhaHash = await bcrypt.hash('123456', 10); // Senha para teste
    try {
        await Usuario.create({
            nome: 'Administrador',
            email: 'admin@bestbuy.com',
            senha: senhaHash
        });
        console.log('Usuário Admin criado com sucesso!');
        process.exit();
    } catch (err) {
        console.error('Erro ao criar usuário:', err);
    }
}

criarAdmin();