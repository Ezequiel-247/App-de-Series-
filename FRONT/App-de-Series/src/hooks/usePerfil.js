import { useState, useEffect, useContext } from "react";
import { UserContext } from "../context/userContextValue";
import { useNavigate } from "react-router-dom";
import { DEFAULT_AVATAR_URL } from "../js/config";
import { apiFetch } from "../js/api";
import { asegurarListaPerfiles, guardarPerfilActivo } from "../js/utils";
import { ES_DESARROLLO } from "../js/errorMessages";

const usePerfil = () => {
    const { user, logout } = useContext(UserContext);
    const [perfiles, setPerfiles] = useState([]);
    const [error, setError] = useState(null);
    const [modoEdicion, setModoEdicion] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) return; // RutaProtegida ya redirige al login

        const fetchPerfiles = async () => {
            try {
                const data = await apiFetch(`/usuario/${user.id}/perfiles`);
                const perfilesArray = asegurarListaPerfiles(data);
                setPerfiles(perfilesArray);
            } catch (err) {
                if (ES_DESARROLLO) console.error(err);
                setError("Error al cargar los perfiles");
            }
        };

        fetchPerfiles();
    }, [user]);

    const eliminarPerfil = async (id) => {
        try {
            await apiFetch(`/perfil/${id}`, { method: "DELETE" });
            setPerfiles((actuales) => actuales.filter((p) => p.id !== id));
        } catch (err) {
            if (ES_DESARROLLO) console.error(err);
            setError(err.status ? err.message : "No se pudo conectar con el servidor");
        }
    };

    const irAPeliculas = (perfilId) => {
        const perfil = perfiles.find((perfil) => perfil.id === perfilId);
        if (perfil) {
            guardarPerfilActivo(perfil, perfil.avatar ? perfil.avatar.url : DEFAULT_AVATAR_URL);
            navigate("/inicio");
        }
    };

    const toggleModoEdicion = () => setModoEdicion((m) => !m);

    const cerrarSesion = () => {
        logout();
        navigate("/", { replace: true });
    };

    return {
        user,
        perfiles,
        eliminarPerfil,
        irAPeliculas,
        modoEdicion,
        toggleModoEdicion,
        cerrarSesion,
        error
    };
};

export {
    usePerfil
}