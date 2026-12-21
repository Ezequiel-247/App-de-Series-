import { API_URL } from "./config";
import { obtenerToken } from "./sesion";

// Error con el status HTTP, para que cada hook decida qué mostrar
export class ApiError extends Error {
    constructor(mensaje, status, data) {
        super(mensaje);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

const EVENTO_SESION_EXPIRADA = "sesion-expirada";

/**
 * Wrapper único sobre fetch para hablar con la API.
 * - Arma la URL a partir de API_URL.
 * - Agrega el token (salvo auth: false) y el Content-Type cuando hay body.
 * - Parsea el JSON y, si la respuesta no es OK, lanza ApiError con el mensaje del back.
 * - Ante un 401 con token, avisa a la app que la sesión expiró (UserContext cierra sesión).
 *
 * Uso: const perfiles = await apiFetch(`/usuario/${id}/perfiles`);
 *      await apiFetch(`/perfil/${id}/lista`, { method: "POST", body: { contenidoId } });
 */
export const apiFetch = async (ruta, { method = "GET", body, auth = true, token } = {}) => {
    const tokenFinal = auth ? (token ?? obtenerToken()) : null;

    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (tokenFinal) headers.Authorization = `Bearer ${tokenFinal}`;

    const res = await fetch(`${API_URL}${ruta}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    // Algunas respuestas pueden venir vacías: no rompemos por eso
    const data = await res.json().catch(() => null);

    if (res.status === 401 && tokenFinal) {
        window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA));
    }

    if (!res.ok) {
        const mensaje = data?.error || data?.detalle || data?.message || "Error en el servidor";
        throw new ApiError(mensaje, res.status, data);
    }

    return data;
};

// Suscripción al aviso de sesión expirada. Devuelve la función para desuscribirse.
export const alExpirarSesion = (callback) => {
    window.addEventListener(EVENTO_SESION_EXPIRADA, callback);
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, callback);
};
