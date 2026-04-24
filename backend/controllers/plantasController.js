const asyncHandler = require('express-async-handler')
const Planta = require('../models/plantaModels')

//Mostrar las plantas del catalogo
const getPlantas = asyncHandler(async(req, res)=> {
    const plantas = await Planta.find({})
    res.status(200).json(plantas)
})

//Añadir una nueva planta
const addPlantas = asyncHandler(async(req, res) => {
    
    if (!req.body.nombre || !req.body.precio || !req.body.categoria) {
        res.status(400)
        throw new Error("Teclea todos los campos obligatorios")
    }

    const planta = await Planta.create({
        nombre: req.body.nombre,
        nombreCientifico: req.body.nombreCientifico,
        precio: req.body.precio,
        categoria: req.body.categoria,
        url: req.body.url
    })

    if(planta) {
        res.status(201).json(planta)
    }else{
        res.status(500)
        throw new Error("Hubo un error")
    }
})

//Actualizar una planta
const updatePlantas = asyncHandler(async(req, res) => {
    const planta = await Planta.findById(req.params.id)

    if (!planta) {
        res.status(404)
        throw new Error("Planta no encontrada")
    } 

    const plantaActualizada = await Planta.findByIdAndUpdate(req.params.id, req.body, {new: true})
    res.status(200).json(plantaActualizada)
})

//Eliminar planta
const deletePlantas = asyncHandler(async(req, res) => {
    const planta = await Planta.findById(req.params.id)

    if (!planta) {
        res.status(404)
        throw new Error("Planta no encontrada")
    } else{
        await planta.deleteOne()
        res.status(200).json({"Mensaje": "Planta eliminado"})
    }
})


module.exports = {
    getPlantas, addPlantas, deletePlantas, updatePlantas
}
