import avatarPorDefecto from "../Multimedia/avatar.svg";

// Configuración global de la API
// Se toma de VITE_API_URL (ver .env.example). Si no está definida, se usa el valor por defecto según el modo.
export const API_URL = import.meta.env.VITE_API_URL
  || (import.meta.env.PROD
    ? 'https://app-de-series-estilo-netflix.onrender.com'
    : 'http://localhost:3000');

// Avatar que se muestra cuando un perfil no tiene uno propio cargado.
// Único en toda la app para que la pantalla de perfiles y el NavBar nunca muestren imágenes distintas.
export const DEFAULT_AVATAR_URL = avatarPorDefecto;