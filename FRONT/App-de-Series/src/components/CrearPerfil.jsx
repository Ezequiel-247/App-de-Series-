import { useCrearPerfil } from "../hooks/useCrearPerfil";
import "../style/CrearPerfil.css";

const CrearPerfil = () => {
    const { 
        user, 
        nombre, 
        setNombre, 
        avatarId, 
        setAvatarId, 
        avatares, 
        cargando, 
        handleSubmit 
    } = useCrearPerfil();

    if (!user) return <p>Cargando usuario...</p>;

    return ( 
        <div className="page-container">
        <div className="formulario-container">
            <div className="formulario">
            <h1>Crear nuevo perfil</h1>

            <form onSubmit={handleSubmit}>
                <div className="username">
                <input
                    type="text"
                    id="nombrePerfil"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                    placeholder=" "
                />
                <label htmlFor="nombrePerfil">Nombre del perfil</label>
                </div>

                <div className="avatar-selection">
                <label>Selecciona un avatar:</label>
                <div className="avatar-grid">
                    {avatares.map((av) => (
                    <button
                        key={av.id}
                        type="button"
                        onClick={() => setAvatarId(av.id)}
                        style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                    >
                        <img
                            src={av.url}
                            alt={av.nombre}
                            className={avatarId === av.id ? "selected" : ""}
                        />
                    </button>
                    ))}
                </div>
                </div>

                <input 
                    type="submit" 
                    value={cargando ? "Creando..." : "Crear"} 
                    disabled={cargando}
                    style={{ opacity: cargando ? 0.7 : 1, cursor: cargando ? 'wait' : 'pointer' }}
                />
            </form>
            </div>
        </div>
        </div>
    );
};

export default CrearPerfil;
