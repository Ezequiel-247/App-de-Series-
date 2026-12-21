import { getEmbedUrl } from "../../js/utils";
import { useTeclaEscape } from "../../hooks/useTeclaEscape";

const ModalTrailer = ({ contenido, onCerrar }) => {
    useTeclaEscape(onCerrar);

    return (
        <div className="trailer-overlay" onClick={onCerrar} role="dialog" aria-modal="true" aria-label={`Tráiler de ${contenido.nombre}`}>
            <div className="trailer-container">
                <button className="close-trailer" onClick={onCerrar} aria-label="Cerrar tráiler">✕</button>
                <iframe
                    src={getEmbedUrl(contenido.trailerUrl)}
                    title={contenido.nombre}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
};

export default ModalTrailer;
