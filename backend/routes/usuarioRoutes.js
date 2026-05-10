const express = require('express');
const router = express.Router();

const {
    registrarUsuario,
    loginUsuario
} = require('../controllers/usuarioController');

// Registrar usuario
router.post('/registro', registrarUsuario);

// Iniciar sesión
router.post('/login', loginUsuario);

module.exports = router;