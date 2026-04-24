const express = require('express')
const router = express.Router()

const {getMensajes, addMensajes} = require('../controllers/mensajesController')

//obtener mensajes
router.get('/', getMensajes)

//agregar mensajes
router.post('/', addMensajes)

module.exports = router