const { Perfil } = require("../db/models");

// Todos estos middlewares van DESPUÉS de verifyToken (necesitan req.user).

const esAdministrador = (user) => user?.rol === "admin";

// Solo administradores (ABM de contenido y géneros, listado de usuarios)
const esAdmin = (req, res, next) => {
    if (esAdministrador(req.user)) return next();
    return res.status(403).json({ error: "Acción permitida solo para administradores." });
};

// El usuario del token tiene que ser el mismo que el de la URL (o un admin)
const esMismoUsuario = (param = "usuarioId") => (req, res, next) => {
    const esPropio = String(req.user?.id) === String(req.params[param]);
    if (esPropio || esAdministrador(req.user)) return next();
    return res.status(403).json({ error: "No tenés permiso para acceder a los datos de otro usuario." });
};

// El perfil de la URL tiene que pertenecer al usuario del token
const esDuenioDelPerfil = (param = "id") => async (req, res, next) => {
    try {
        const perfil = await Perfil.findByPk(req.params[param]);
        if (!perfil) {
            return res.status(404).json({ error: "Perfil no encontrado" });
        }
        if (String(perfil.usuarioId) !== String(req.user?.id)) {
            return res.status(403).json({ error: "Este perfil no pertenece a tu cuenta." });
        }
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { esAdmin, esMismoUsuario, esDuenioDelPerfil };
