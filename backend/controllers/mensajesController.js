const asyncHandler = require('express-async-handler')
const Mensaje = require('../models/mensajeModel')

//Ver mensajes
const getMensajes = asyncHandler(async(req, res) => {
    const mensajes = await Mensaje.find({})
    res.status(200).json(mensajes)
})

//Crear mensaje
const addMensajes = asyncHandler(async(req, res) => {
    const { nombre, correo, telefono, mensaje} = req.body

    if(!nombre || !correo || !telefono || !mensaje){
        res.status(400)
        throw new Error("Teclea todos los campos obligatorios")
    }

    const nuevoMensaje = await Mensaje.create({
        nombre,
        correo,
        telefono,
        mensaje
    })

    if (nuevoMensaje) {
        res.status(201).json(nuevoMensaje)
    } else {
        res.status(500)
        throw new Error("Hubo un error")
    }
})

module.exports = {
    getMensajes, addMensajes
}
