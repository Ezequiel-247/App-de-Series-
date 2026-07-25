// Configuración global de la API
export const API_URL = import.meta.env.MODE === 'production'
  ? 'https://app-de-series-estilo-netflix.onrender.com'
  : 'http://localhost:3000';

// Avatar que se muestra cuando un perfil no tiene uno propio cargado.
// Único en toda la app para que la pantalla de perfiles y el NavBar nunca muestren imágenes distintas.
export const DEFAULT_AVATAR_URL = "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png";