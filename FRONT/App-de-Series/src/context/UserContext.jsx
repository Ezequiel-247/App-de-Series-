import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { alExpirarSesion } from "../js/api";
import { guardarSesion, leerSesion, borrarSesion } from "../js/sesion";
import { UserContext } from "./userContextValue";

export const UserProvider = ({ children }) => {
    const navigate = useNavigate();
    // Si el token guardado ya venció, arrancamos sin sesión (evita pantallas que fallan en silencio)
    const [sesion, setSesion] = useState(leerSesion);

    // recordar = true -> la sesión sobrevive a cerrar el navegador ("Recordarme")
    const login = useCallback((userData, authToken, recordar = false) => {
        guardarSesion(userData, authToken, recordar);
        setSesion({ user: userData, token: authToken });
    }, []);

    const logout = useCallback(() => {
        borrarSesion();
        setSesion({ user: null, token: null });
    }, []);

    // Si la API responde 401 (token vencido o inválido), cerramos sesión y volvemos al login
    useEffect(() => {
        return alExpirarSesion(() => {
            logout();
            navigate("/login", {
                replace: true,
                state: { mensaje: "Tu sesión expiró. Iniciá sesión de nuevo." },
            });
        });
    }, [logout, navigate]);

    return (
        <UserContext.Provider value={{ user: sesion.user, token: sesion.token, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};
