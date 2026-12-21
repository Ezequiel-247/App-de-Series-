import logo from "../../Multimedia/logo.svg";

// Animación de bienvenida al entrar con un perfil. Los tiempos están en Inicio.css (sección Intro).
const IntroBienvenida = ({ nombre, avatar, onSaltar }) => (
    <div className="intro-overlay" onClick={onSaltar} role="presentation">
        <div className="intro-glow" aria-hidden="true"></div>
        <div className="intro-rayos" aria-hidden="true"></div>

        <div className="intro-contenido">
            <div className="intro-avatar">
                <img src={avatar} alt="" />
            </div>

            <p className="intro-saludo">Bienvenido/a</p>

            <h1 className="intro-nombre" aria-label={nombre}>
                {[...nombre].map((letra, i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        style={{ animationDelay: `${1.0 + i * 0.06}s` }}
                    >
                        {letra === " " ? "\u00A0" : letra}
                    </span>
                ))}
            </h1>

            <div className="intro-barra" aria-hidden="true"></div>
        </div>

        <img src={logo} alt="CineVerse" className="intro-logo" />
        <span className="intro-saltar">Tocá para saltar</span>
    </div>
);

export default IntroBienvenida;
