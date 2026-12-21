import { useEffect } from "react";

// Ejecuta `alPresionar` cuando el usuario aprieta Escape (para cerrar modales)
export const useTeclaEscape = (alPresionar) => {
    useEffect(() => {
        const manejar = (e) => {
            if (e.key === "Escape") alPresionar();
        };
        window.addEventListener("keydown", manejar);
        return () => window.removeEventListener("keydown", manejar);
    }, [alPresionar]);
};
