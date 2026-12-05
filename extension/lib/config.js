// Servidor de Jellylang. Esta es la configuración de desarrollo (cargar la carpeta como "descomprimida").
// scripts/build.mjs sustituye este archivo en el paquete de la Chrome Web Store por el servidor de producción
// y sin ajustes de servidor.
export const DEFAULTS = { apiUrl: "http://localhost:3000", appUrl: "http://localhost:5173" };

// Muestra el botón de ajustes para cambiar el servidor (solo en desarrollo)
export const CUSTOM_SERVER = true;
