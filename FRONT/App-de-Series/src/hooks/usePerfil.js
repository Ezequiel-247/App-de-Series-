import { useState, useEffect, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_URL, DEFAULT_AVATAR_URL } from "../js/config";
import { asegurarListaPerfiles, guardarPerfilActivo, getAuthHeaders } from "../js/utils";
import { ES_DESARROLLO } from "../js/errorMessages";

const usePerfil = () => {
    const { user } = useContext(UserContext);
    const [perfiles, setPerfiles] = useState([]);
    const [error, setError] = useState(null);
    const [modoEdicion, setModoEdicion] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const fetchPerfiles = async () => {
            try {
                const res = await fetch(`${API_URL}/usuario/${user.id}/perfiles`);
                const data = await res.json();
                const perfilesArray = asegurarListaPerfiles(data);
                setPerfiles(perfilesArray);
            } catch (err) {
                if (ES_DESARROLLO) console.error(err);
                setError("Error al cargar los perfiles");
            }
        };

        fetchPerfiles();
    }, [user, navigate]);

    const eliminarPerfil = async (id) => {
        try {
            const res = await fetch(`${API_URL}/perfil/${id}`, {
                method: "DELETE",
                headers: getAuthHeaders(),
            });
            if (res.ok) {
                setPerfiles(perfiles.filter((p) => p.id !== id));
            } else {
                const data = await res.json();
                if (ES_DESARROLLO) console.error(data.error);
                setError(data.error || "Error al eliminar el perfil");
            }
        } catch (err) {
            if (ES_DESARROLLO) console.error(err);
            setError("Error en el servidor");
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

    return {
        user,
        perfiles,
        eliminarPerfil,
        irAPeliculas,
        modoEdicion,
        toggleModoEdicion,
        error
    };
};

export {
    usePerfil
}