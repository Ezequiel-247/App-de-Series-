import { API_URL } from "./config";

// Usado en: useCrearPerfil
const construirAvatarUrl = (avatarSeleccionado) => {
    let resultado = "";

    if (avatarSeleccionado) {
        const esUrlExterna = avatarSeleccionado.url.startsWith("http");

        if (esUrlExterna) {
            resultado = avatarSeleccionado.url;
        } else {
            const slash = avatarSeleccionado.url.startsWith("/") ? "" : "/";
            resultado = `${API_URL}${slash}${avatarSeleccionado.url}`;
        }
    }

    return resultado;
};

// Usado en: useRegister, useCrearPerfil
const esNombreValido = (nombre) => {
    const longitud = nombre.trim().length;
    return longitud >= 3 && longitud <= 15;
};

// Usado en: usePerfil, useCrearPerfil
const guardarPerfilActivo = (perfil, avatarUrl) => {
    localStorage.setItem(
        "perfilSeleccionado",
        JSON.stringify({
            id: perfil.id,
            nombre: perfil.nombre_perfil,
            avatar: avatarUrl,
        })
    );
};

// Usado en: useInicio
const getEmbedUrl = (url) => {
    if (!url) return "";
    if (url.includes("youtube.com/watch?v=")) {
        const videoId = url.split("v=")[1].split("&")[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    return url;
};

// Usado en: useInicio
const getImageUrl = (imagen) => {
    if (!imagen) return "";
    if (imagen.startsWith("http")) return imagen;
    let url = imagen.startsWith("/") ? imagen : `/${imagen}`;
    if (!url.startsWith("/images/")) url = `/images${url}`;
    return `${API_URL}${url}`;
};

// Usado en: useInicio (y helper interno)
const asegurarArray = (data) => {
    return Array.isArray(data) ? data : [];
};

// Usado en: useLogin, usePerfil
const asegurarListaPerfiles = (data) => {
    if (Array.isArray(data)) return data;
    return asegurarArray(data?.perfiles);
};

// Usado en: useInicio
const agregarSinDuplicados = (lista, item) => {
    return lista.some((itemLista) => itemLista.id === item.id) ? lista : [...lista, item];
};

// Usado en: useInicio
const debeMostrarDestacada = (data, busqueda) => {
    return data.length > 0 && !busqueda;
};

// Usado en: useRegister
const esEmailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Usado en: useRegister
const esContraseñaValida = (contraseña) => contraseña.length >= 8;

// Usado en: usePerfil, useInicio
const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export {
    construirAvatarUrl,
    esNombreValido,
    guardarPerfilActivo,
    getEmbedUrl,
    getImageUrl,
    asegurarArray,
    asegurarListaPerfiles,
    agregarSinDuplicados,
    debeMostrarDestacada,
    esEmailValido,
    esContraseñaValida,
    getAuthHeaders
}