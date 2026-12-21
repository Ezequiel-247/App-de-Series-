import { useState, useContext } from "react";
import { UserContext } from "../context/userContextValue";
import { useNavigate, useLocation } from "react-router-dom";
import { apiFetch } from "../js/api";
import { ES_DESARROLLO } from "../js/errorMessages";
import { asegurarListaPerfiles } from "../js/utils";

const useLogin = () => {
    const { login } = useContext(UserContext);
    const [identificador, setIdentificador] = useState("");
    const [contraseña, setContraseña] = useState("");
    const location = useLocation();
    // Si venimos de una sesión expirada, mostramos el aviso en el formulario
    const [error, setError] = useState(location.state?.mensaje || "");
    const [recordarme, setRecordarme] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!identificador || !contraseña) {
            setError("Todos los campos son obligatorios");
            return;
        }

        try {
            const data = await apiFetch("/usuario/login", {
                method: "POST",
                body: { identificador, contraseña, recordarme },
                auth: false,
            });

            login(data.usuario, data.token, recordarme);

            // Pasamos el token recién recibido de forma explícita
            const perfilesData = await apiFetch(`/usuario/${data.usuario.id}/perfiles`, {
                token: data.token,
            });

            const perfiles = asegurarListaPerfiles(perfilesData);

            if (perfiles.length === 0) {
                navigate("/perfil/nuevo");
            } else {
                navigate("/perfil");
            }
        } catch (err) {
            if (ES_DESARROLLO) console.error(err);
            // ApiError trae el mensaje del back (ej: "Credenciales incorrectas"); un error de red no
            setError(err.status ? err.message : "No se pudo conectar con el servidor");
        }
    };

    return {
        identificador,
        setIdentificador,
        contraseña,
        setContraseña,
        error,
        recordarme,
        setRecordarme,
        handleSubmit
    };
};

export {
    useLogin

}