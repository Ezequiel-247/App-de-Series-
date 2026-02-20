import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../js/config";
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
            setError("La contraseña debe tener al menos 8 caracteres.");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/usuario`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, email, contraseña }),
            });

            const data = await res.json();

            if (res.status !== 201) {
                setError(data.error || "Error en el registro");
                return;
            }

            navigate("/login");
        } catch (err) {
            if (ES_DESARROLLO) console.error(err);
            setError("Error del servidor");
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