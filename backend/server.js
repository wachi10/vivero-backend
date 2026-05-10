const express = require('express')
const colors = require('colors')
const dotenv = require('dotenv').config()
const connectDB = require('./config/db')
const port = process.env.PORT || 5000
const {errorHandler} = require('./middleware/errorMiddleware')
const cors = require("cors")

connectDB()

const app = express()

app.use(cors())

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/api/plantas', require('./routes/plantasRoutes'))
app.use('/api/mensajes', require('./routes/mensajesRoutes'))
app.use('/api/usuarios', require('./routes/usuarioRoutes'));

app.use(errorHandler)

app.listen(port, () => console.log(`Servidor iniciado en el puerto ${port}`))