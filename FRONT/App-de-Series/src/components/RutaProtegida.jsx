import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { UserContext } from "../context/userContextValue";

/**
 * Envuelve las rutas que requieren sesión iniciada.
 * - Sin sesión: redirige al login.
 * - Con requierePerfil y sin perfil elegido: redirige a la selección de perfiles.
 */
const RutaProtegida = ({ children, requierePerfil = false }) => {
    const { user, token } = useContext(UserContext);
    const location = useLocation();

    if (!user || !token) {
        return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
    }

    if (requierePerfil && !localStorage.getItem("perfilSeleccionado")) {
        return <Navigate to="/perfil" replace />;
    }

    return children;
};

export default RutaProtegida;
