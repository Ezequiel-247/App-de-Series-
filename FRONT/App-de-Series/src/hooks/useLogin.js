import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../js/config";
import { ES_DESARROLLO } from "../js/errorMessages";
import { asegurarListaPerfiles } from "../js/utils";

const useLogin = () => {
    const { login } = useContext(UserContext);
    const [identificador, setIdentificador] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [error, setError] = useState("");
    const [recordarme, setRecordarme] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!identificador || !contraseña) {
            setError("Todos los campos son obligatorios");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/usuario/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ identificador, contraseña }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Error en el servidor");
                return;
            }

            login(data.usuario, data.token);

            if (recordarme) localStorage.setItem("user", JSON.stringify(data.usuario));

            const perfilesRes = await fetch(
                `${API_URL}/usuario/${data.usuario.id}/perfiles`
            );
            const perfilesData = await perfilesRes.json();

            const perfiles = asegurarListaPerfiles(perfilesData);

            if (perfiles.length === 0) {
                navigate("/perfil/nuevo");
            } else {
                navigate("/perfil");
            }
        } catch (err) {
            if (ES_DESARROLLO) console.error(err);
            setError("Error en el servidor");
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