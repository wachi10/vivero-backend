const mongoose = require('mongoose')

const mensajeSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: [true, "Agrega tu nombre"]
    },
    correo: {
        type: String,
        required: [true, "Agrega tu correo"],
        match: [/.+\@.+\..+/, 'Por favor agrega un correo válido']
    },
    telefono: {
        type: String,
        required: [true, "Agrega tu teléfono"]
    },
    mensaje: {
        type: String,
        required: [true, "Escribe tu mensaje"]
    }
},{
    timestamps: true
})

module.exports = mongoose.model('Mensaje', mensajeSchema)