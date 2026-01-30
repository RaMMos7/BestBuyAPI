const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductController.js');
const verificarToken = require('../middleware/authMiddleware.js');

// Rota pública
router.get("/", productController.listarTodos);
router.delete("/excluir/:id", verificarToken, productController.excluir);
router.put("/editar/:id", verificarToken, productController.editar);
router.post("/cadastro", verificarToken, productController.criar);

module.exports = router;