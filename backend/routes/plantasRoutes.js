const express = require('express')
const router = express.Router()

const {getPlantas, addPlantas, updatePlantas, deletePlantas} = require('../controllers/plantasController')

const {verificarToken, verificarAdmin} = require('../middleware/authMiddleware')

//obtener plantas
router.get('/', getPlantas)

//agregar plantas
router.post('/', verificarToken, verificarAdmin, addPlantas)

//actualizar alguna planta
router.put('/:id', verificarToken, verificarAdmin, updatePlantas)

//borrar plantas
router.delete('/:id', verificarToken, verificarAdmin, deletePlantas)

module.exports = router