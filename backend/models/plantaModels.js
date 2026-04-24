const mongoose = require('mongoose')

const plantaSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: [true, "Agregue el nombre de la planta"]
    },
    nombreCientifico: {
        type: String
    },
    precio: {
        type: Number,
        required: [true, "Agregue el precio"]
    },
    categoria: {
        type: String,
        required: [true, "Exterior, Interior o Suculenta"]
    },
    url: {
        type: String,
    },
},{
    timestamps: true
})

module.exports = mongoose.model('Planta', plantaSchema)