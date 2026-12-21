import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/userContextValue";
import logo from "../Multimedia/logo.svg";
import "../style/NoEncontrado.css";

const NoEncontrado = () => {
    const { user } = useContext(UserContext);

    return (
        <main className="no-encontrado">
            <Link to="/" className="no-encontrado-logo">
                <img src={logo} alt="CineVerse" />
            </Link>

            <p className="no-encontrado-codigo">404</p>
            <h1>¿Te perdiste?</h1>
            <p className="no-encontrado-texto">
                No encontramos esta página. Puede que el enlace esté roto o que la página ya no exista.
            </p>

            <Link to={user ? "/inicio" : "/"} className="no-encontrado-boton">
                {user ? "Volver al inicio" : "Ir a la página principal"}
            </Link>
        </main>
    );
};

export default NoEncontrado;
