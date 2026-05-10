const Usuario = require('../models/usuarioModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const registrarUsuario = async (req, res) => {

    try {

        const { nombre, correo, password } = req.body;

     
        const usuarioExiste = await Usuario.findOne({ correo });

        if (usuarioExiste) {
            return res.status(400).json({
                mensaje: 'El usuario ya existe'
            });
        }

        
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

    
        const nuevoUsuario = await Usuario.create({
            nombre,
            correo,
            password: passwordEncriptada,
            rol: 'usuario'
        });

        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                correo: nuevoUsuario.correo,
                rol: nuevoUsuario.rol
            }
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al registrar usuario'
        });

    }

};


const loginUsuario = async (req, res) => {

    try {

        const { correo, password } = req.body;

       
        const usuario = await Usuario.findOne({ correo });

        if (!usuario) {
            return res.status(400).json({
                mensaje: 'Usuario no encontrado'
            });
        }

    
        const passwordCorrecta = await bcrypt.compare(password, usuario.password);

        if (!passwordCorrecta) {
            return res.status(400).json({
                mensaje: 'Contraseña incorrecta'
            });
        }

    
        const token = jwt.sign(
            {
                id: usuario._id,
                rol: usuario.rol
            },
            'secreto_super_seguro',
            {
                expiresIn: '1d'
            }
        );

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                correo: usuario.correo,
                rol: usuario.rol
            }
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al iniciar sesión'
        });

    }

};

module.exports = {
    registrarUsuario,
    loginUsuario
};