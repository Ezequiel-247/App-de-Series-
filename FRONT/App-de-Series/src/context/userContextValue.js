import { createContext } from "react";

// El objeto de contexto vive separado del Provider para que Fast Refresh funcione
// (un archivo .jsx debería exportar solo componentes).
export const UserContext = createContext();
