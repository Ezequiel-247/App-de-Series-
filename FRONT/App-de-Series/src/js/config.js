// Configuración global de la API
export const API_URL = import.meta.env.MODE === 'production'
  ? 'https://app-de-series-estilo-netflix.onrender.com'
  : 'http://localhost:3000';