const express = require('express')
const router = express.Router()

const {getPlantas, addPlantas, updatePlantas, deletePlantas} = require('../controllers/plantasController')

//obtener plantas
router.get('/', getPlantas)

//agregar plantas
router.post('/', addPlantas)

//actualizar alguna planta
router.put('/:id', updatePlantas)

//borrar plantas
router.delete('/:id', deletePlantas)

module.exports = router