import { tokenVencido } from "./tokens";

// Dónde se guarda la sesión según "Recordarme":
// - marcado:     localStorage   -> sobrevive a cerrar el navegador
// - sin marcar:  sessionStorage -> se borra al cerrar la pestaña
const CLAVE_TOKEN = "token";
const CLAVE_USUARIO = "user";
const CLAVE_PERFIL = "perfilSeleccionado";

const almacenes = () => [localStorage, sessionStorage];

const borrarSesion = () => {
    almacenes().forEach((almacen) => {
        almacen.removeItem(CLAVE_TOKEN);
        almacen.removeItem(CLAVE_USUARIO);
    });
    localStorage.removeItem(CLAVE_PERFIL);
};

const guardarSesion = (usuario, token, recordar) => {
    borrarSesion(); // evita que quede una sesión vieja en el otro almacén
    const almacen = recordar ? localStorage : sessionStorage;
    almacen.setItem(CLAVE_TOKEN, token);
    almacen.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
};

// Devuelve { user, token } de la sesión guardada, o nulls si no hay o el token venció
const leerSesion = () => {
    for (const almacen of almacenes()) {
        const token = almacen.getItem(CLAVE_TOKEN);
        const usuario = almacen.getItem(CLAVE_USUARIO);
        if (token && usuario && !tokenVencido(token)) {
            try {
                return { user: JSON.parse(usuario), token };
            } catch {
                break;
            }
        }
    }
    borrarSesion();
    return { user: null, token: null };
};

const obtenerToken = () =>
    localStorage.getItem(CLAVE_TOKEN) ?? sessionStorage.getItem(CLAVE_TOKEN);

export { guardarSesion, leerSesion, borrarSesion, obtenerToken };
