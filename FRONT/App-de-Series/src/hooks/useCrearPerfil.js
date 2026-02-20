import { useState, useEffect, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../js/config";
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
                const res = await fetch(`${API_URL}/api/avatars`);
                const data = await res.json();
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
            const res = await fetch(`${API_URL}/usuario/${user.id}/perfiles`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre_perfil: nombre, avatarId }),
            });

            if (res.ok) {
                const data = await res.json();

                if (ES_DESARROLLO) console.log("Perfil creado:", data);

                const avatarSeleccionado = avatares.find((a) => a.id === avatarId);
                const avatarUrl = construirAvatarUrl(avatarSeleccionado);
                guardarPerfilActivo(data, avatarUrl);

                navigate("/inicio");

            } else {
                const data = await res.json();
                setError(resolverError(data.error));
            }

        } catch (err) {
            if (ES_DESARROLLO) console.error("Error de red:", err);
            setError("Error de conexión. Verificá tu red e intentá de nuevo.");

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