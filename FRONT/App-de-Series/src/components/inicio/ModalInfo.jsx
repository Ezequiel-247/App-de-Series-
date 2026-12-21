import { useTeclaEscape } from "../../hooks/useTeclaEscape";

const ModalInfo = ({ contenido, onCerrar }) => {
    useTeclaEscape(onCerrar);

    return (
        <div className="info-overlay" onClick={onCerrar} role="dialog" aria-modal="true" aria-labelledby="info-titulo">
            <div className="info-container" onClick={(e) => e.stopPropagation()}>
                <button className="close-info" onClick={onCerrar} aria-label="Cerrar información">✕</button>
                <h2 className="info-titulo" id="info-titulo">{contenido.nombre}</h2>
                <div className="info-meta">
                    <span className="info-anio">{contenido.fecha_estreno?.split("-")[0]}</span>
                    <span className="info-tipo">{contenido.tipo === "pelicula" ? "Película" : "Serie"}</span>
                </div>
                <p className="info-descripcion">{contenido.descripcion}</p>
            </div>
        </div>
    );
};

export default ModalInfo;
