// --- Lógica de manejo de errores ---
const ES_DESARROLLO = import.meta.env.DEV;

const logDev = (msg, err) => {
    if (ES_DESARROLLO) {
        console.error(msg, err);
    }
};

const ERRORES_PERFIL = [
    {
        condicion: (error) => error?.includes("SQLITE_BUSY"),
        mensaje: "Error del servidor, intentá de nuevo más tarde.",
        log: true,
    },
    {
        condicion: (error) => error?.includes("Validation error") || error?.includes("perfil con ese nombre"),
        mensaje: "El perfil ya existe. Intenta con otro nombre.",
        log: false,
    },
    {
        condicion: (error) => error?.includes("No puede tener más de 3 perfiles"),
        mensaje: "Ya alcanzaste el límite máximo de 3 perfiles.",
        log: false,
    },
];

const FALLBACK = "No se pudo crear el perfil. Intentá de nuevo.";


const buscarErrorEnLista = (errorString) => {
    return ERRORES_PERFIL.find(({ condicion }) => condicion(errorString));
};


const procesarErrorEncontrado = (errorEncontrado, errorString) => {
    if (errorEncontrado.log) {
        logDev("Error servidor:", errorString);
    }
    return errorEncontrado.mensaje;
};

const resolverError = (errorString) => {
    const errorEncontrado = buscarErrorEnLista(errorString);

    if (errorEncontrado) {
        return procesarErrorEncontrado(errorEncontrado, errorString);
    }

    logDev("Error desconocido:", errorString);
    return FALLBACK;
};

export {
    resolverError,
    ES_DESARROLLO
}