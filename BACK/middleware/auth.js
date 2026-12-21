const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ error: 'Acceso denegado. Se requiere un token.' });
    }

    try {
        // Si el token viene como "Bearer xxxxx", limpiamos el prefijo
        const tokenLimpio = token.replace(/^Bearer\s+/i, "");
        const verified = jwt.verify(tokenLimpio, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (error) {
        // 401: el cliente no está autenticado (token inválido o vencido), debe volver a iniciar sesión
        res.status(401).json({ error: 'Token no válido o expirado.' });
    }
};

module.exports = verifyToken;
