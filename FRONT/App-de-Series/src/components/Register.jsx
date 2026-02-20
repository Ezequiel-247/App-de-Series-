import { Link } from "react-router-dom";
import { useRegister } from "../hooks/useRegister";
import Footer from "./Footer";
import "../style/Login.css"

const Register = () => {
    const {
        nombre,
        setNombre,
        email,
        setEmail,
        contraseña,
        setContraseña,
        error,
        handleSubmit
    } = useRegister();

    return (
        <div className="page-container">
        <div className="formulario-container">
            <div className="formulario">
            <h1>Registrarse</h1>
            <form onSubmit={handleSubmit}>
                <div className="username">
                <input
                    type="text"
                    id="nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                    placeholder=" "
                />
                <label htmlFor="nombre">Nombre</label>
                </div>
                <div className="username">
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder=" "
                />
                <label htmlFor="email">Email</label>
                </div>
                <div className="username">
                <input
                    type="password"
                    id="password"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                    required
                    placeholder=" "
                />
                <label htmlFor="password">Contraseña</label>
                </div>
                <input type="submit" value="Crear cuenta" />
                {error && <p className="error">{error}</p>}
            </form>
            <div className="registrarse">
                <p>¿Ya tienes cuenta?</p>
                <Link to="/login">Inicia sesión</Link>
            </div>
            </div>
        </div>
        <Footer />
        </div>
    );
};

export default Register;
