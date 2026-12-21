import { Link } from "react-router-dom";
import { usePerfil } from "../hooks/usePerfil";
import { DEFAULT_AVATAR_URL } from "../js/config";
import Footer from "./Footer";
import "../style/Perfil.css";

const Perfil = () => {
    const {
        user,
        perfiles,
        eliminarPerfil,
        irAPeliculas,
        modoEdicion,
        toggleModoEdicion,
        cerrarSesion
    } = usePerfil();

    if (!user) {
        return <p>Cargando...</p>;
    }

    const handleClickPerfil = (perfilId) => {
        if (modoEdicion) {
            eliminarPerfil(perfilId);
        } else {
            irAPeliculas(perfilId);
        }
    };

    return (
        <div className="perfil-page">
            <div className="perfil-vignette"></div>
            <div className="perfil-content">
                <h1 className="perfil-titulo">¿Quién está mirando?</h1>
                <div className="perfil-lista">
                    {perfiles.map((perfil) => (
                        <div key={perfil.id} className="perfil-item">
                            <button
                                onClick={() => handleClickPerfil(perfil.id)}
                                className="perfil-btn"
                                aria-label={modoEdicion ? `Eliminar ${perfil.nombre_perfil}` : `Entrar como ${perfil.nombre_perfil}`}
                            >
                                <div className="perfil-avatar-wrapper">
                                    <img
                                        src={perfil.avatar?.url || DEFAULT_AVATAR_URL}
                                        alt=""
                                        className="perfil-avatar"
                                    />
                                    {modoEdicion && (
                                        <span className="perfil-avatar-eliminar" aria-hidden="true">✕</span>
                                    )}
                                </div>
                                <p className="perfil-nombre">{perfil.nombre_perfil}</p>
                            </button>
                        </div>
                    ))}

                    {perfiles.length < 3 && !modoEdicion && (
                        <Link
                            to="/perfil/nuevo"
                            className="perfil-agregar"
                        >
                            <span className="plus-icon">+</span>
                        </Link>
                    )}
                </div>

                <div className="perfil-acciones">
                    <button className="perfil-administrar" onClick={toggleModoEdicion}>
                        {modoEdicion ? "Listo" : "Administrar Perfiles"}
                    </button>
                    {!modoEdicion && (
                        <button className="perfil-cerrar-sesion" onClick={cerrarSesion}>
                            Cerrar sesión
                        </button>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Perfil;
