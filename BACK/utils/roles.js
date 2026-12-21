// El rol de administrador se define por variable de entorno (ADMIN_EMAILS=uno@mail.com,otro@mail.com)
// en lugar de una columna en la base: así sobrevive a los reinicios de Render (la base SQLite se recrea)
// y no hace falta migrar la tabla Usuarios.
const obtenerRol = (email) => {
    const admins = (process.env.ADMIN_EMAILS || "")
        .split(",")
        .map((mail) => mail.trim().toLowerCase())
        .filter(Boolean);

    return admins.includes(String(email).toLowerCase()) ? "admin" : "usuario";
};

module.exports = { obtenerRol };
