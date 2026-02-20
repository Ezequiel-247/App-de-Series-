import { Link } from "react-router-dom";
import { usePerfil } from "../hooks/usePerfil";
import Footer from "./Footer";
import "../style/Perfil.css";

const Perfil = () => {
    const { 
        user, 
        perfiles, 
        eliminarPerfil, 
        irAPeliculas 
    } = usePerfil();

    if (!user) {
        return <p>Cargando...</p>;
    }

    return (
        <div className="page-container">
        <div className="formulario-container">
            <div className="formulario">
            <h1>Bienvenido/a, {user.nombre}</h1>
            <div className="perfil-lista">
                {perfiles.map((perfil) => (
                <div key={perfil.id} className="perfil-item">
                    <button
                        onClick={() => irAPeliculas(perfil.id)}
                        className="perfil-btn"
                        aria-label={`Entrar como ${perfil.nombre_perfil}`}
                    >
                        <img
                        src={perfil.avatar?.url || "https://via.placeholder.com/100"}
                        alt=""
                        className="perfil-avatar"
                        />
                        <p className="perfil-nombre">{perfil.nombre_perfil}</p>
                    </button>
                    <button onClick={() => eliminarPerfil(perfil.id)} className="btn-eliminar">Eliminar</button>
                </div>
                ))}

                {perfiles.length < 3 && (
                <Link
                    to="/perfil/nuevo"
                    className="perfil-agregar"
                >
                    <span className="plus-icon">+</span>
                </Link>
                )}
            </div>
            </div>
        </div>
        <Footer />
        </div>
    );
};

export default Perfil;
