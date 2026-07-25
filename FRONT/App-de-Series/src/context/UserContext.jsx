import { createContext, useState, useEffect } from "react";

// Creamos el contexto
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    // Inicializamos el estado desde localStorage
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const [token, setToken] = useState(() => localStorage.getItem("token"));

    // Sincronizamos localStorage cada vez que cambia el usuario
    useEffect(() => {
        if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        } else {
        localStorage.removeItem("user");
        }
    }, [user]);

    useEffect(() => {
        if (token) {
        localStorage.setItem("token", token);
        } else {
        localStorage.removeItem("token");
        }
    }, [token]);

    // Función para iniciar sesión
    const login = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
    };

    // Función para cerrar sesión
    const logout = () => {
        setUser(null);
        setToken(null);
    };

    return (
        <UserContext.Provider value={{ user, token, login, logout }}>
        {children}
        </UserContext.Provider>
    );
};
