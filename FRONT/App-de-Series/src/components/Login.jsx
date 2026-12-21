import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
import Footer from "./Footer";
import "../style/Login.css"

const Login = () => {
    const {
        identificador,
        setIdentificador,
        contraseña,
        setContraseña,
        error,
        recordarme,
        setRecordarme,
        handleSubmit
    } = useLogin();

    return (
        <div className="page-container">
            <div className="formulario-container">
                <form className="formulario" onSubmit={handleSubmit}>
                    <h1>Login</h1>

                    <div className="username">
                        <input
                            type="text"
                            id="usuario"
                            required
                            value={identificador}
                            onChange={(e) => setIdentificador(e.target.value)}
                            placeholder=" "
                        />
                        <label htmlFor="usuario">Usuario</label>
                    </div>

                    <div className="username">
                        <input
                            type="password"
                            id="password"
                            required
                            value={contraseña}
                            onChange={(e) => setContraseña(e.target.value)}
                            placeholder=" "
                        />
                        <label htmlFor="password">Contraseña</label>
                    </div>

                    <div className="input">
                        <input
                            type="checkbox"
                            id="remember"
                            checked={recordarme}
                            onChange={(e) => setRecordarme(e.target.checked)}
                        />
                        <label htmlFor="remember">Recordarme</label>
                    </div>

                    <input type="submit" value="Ingresar" />

                    <div className="registrarse">
                        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
                    </div>

                    {error && <div className="error">{error}</div>}
                </form>
            </div>

            {/* Footer abajo */}
            <Footer />
        </div>
    );
};

export default Login;
