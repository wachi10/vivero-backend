const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        });
    }

    try {

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, 'secreto_super_seguro');

        req.usuario = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            mensaje: 'Token inválido'
        });

    }
};

// Verificar admin
const verificarAdmin = (req, res, next) => {

    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({
            mensaje: 'Acceso solo para administradores'
        });
    }

    next();
};

module.exports = {
    verificarToken,
    verificarAdmin
};