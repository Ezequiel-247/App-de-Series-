import { useState, useEffect, useContext } from "react";
import { UserContext } from "../context/userContextValue";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../js/api";
import { resolverError, ES_DESARROLLO} from "../js/errorMessages";
import { construirAvatarUrl, esNombreValido, guardarPerfilActivo } from "../js/utils";

const useCrearPerfil = () => {
    const { user } = useContext(UserContext);
    const [nombre, setNombre] = useState("");
    const [avatarId, setAvatarId] = useState(null);
    const [avatares, setAvatares] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAvatares = async () => {
            try {
                const data = await apiFetch("/api/avatars", { auth: false });
                setAvatares(data);
            } catch (err) {
                if (ES_DESARROLLO) console.error("Error al cargar avatares:", err);
            }
        };
        fetchAvatares();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (cargando) return;

        if (!esNombreValido(nombre)) {
            setError("El nombre del perfil debe tener entre 3 y 15 caracteres.");
            return;
        }

        if (!avatarId) {
            setError("Debes seleccionar un avatar.");
            return;
        }

        setCargando(true);

        try {
            const data = await apiFetch(`/usuario/${user.id}/perfiles`, {
                method: "POST",
                body: { nombre_perfil: nombre, avatarId },
            });

            if (ES_DESARROLLO) console.log("Perfil creado:", data);

            const avatarSeleccionado = avatares.find((a) => a.id === avatarId);
            const avatarUrl = construirAvatarUrl(avatarSeleccionado);
            guardarPerfilActivo(data, avatarUrl);

            navigate("/inicio");

        } catch (err) {
            if (err.status) {
                setError(resolverError(err.message));
            } else {
                if (ES_DESARROLLO) console.error("Error de red:", err);
                setError("Error de conexión. Verificá tu red e intentá de nuevo.");
            }

        } finally {
            setCargando(false);
        }
};

    return {
        user,
        nombre,
        setNombre,
        avatarId,
        setAvatarId,
        avatares,
        cargando,
        error,
        handleSubmit
    };
};

export {
    useCrearPerfil
}