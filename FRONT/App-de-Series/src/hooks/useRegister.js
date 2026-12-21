import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../js/api";
import { esNombreValido, esEmailValido, esContraseñaValida } from "../js/utils";
import { ES_DESARROLLO } from "../js/errorMessages";

const useRegister = () => {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!esNombreValido(nombre)) {
            setError("El nombre debe tener entre 3 y 15 caracteres.");
            return;
        }

        if (!esEmailValido(email)) {
            setError("Por favor, ingresá un email válido.");
            return;
        }

        if (!esContraseñaValida(contraseña)) {
            setError("La contraseña debe tener entre 8 y 20 caracteres.");
            return;
        }

        try {
            await apiFetch("/usuario", {
                method: "POST",
                body: { nombre, email, contraseña },
                auth: false,
            });

            navigate("/login");
        } catch (err) {
            if (ES_DESARROLLO) console.error(err);
            setError(err.status ? err.message : "No se pudo conectar con el servidor");
        }
    };

    return {
        nombre,
        setNombre,
        email,
        setEmail,
        contraseña,
        setContraseña,
        error,
        handleSubmit
    };
};

export {
    useRegister
}