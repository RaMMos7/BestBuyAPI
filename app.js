const express = require('express');
const cors = require('cors');
const path = require('path');
const productRoutes = require('./routes/productRoutes.js');
// Se você criou a rota de auth:
const authRoutes = require('./routes/authRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Servir arquivos estáticos (HTML, CSS, JS do front)
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/produtos', productRoutes);
app.use('/auth', authRoutes);

const PORT = 8081;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));