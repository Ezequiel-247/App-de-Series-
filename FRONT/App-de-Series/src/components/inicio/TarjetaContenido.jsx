import { getImageUrl } from "../../js/utils";

// Póster clickeable de una película o serie. Usable con mouse y con teclado (Enter / Espacio).
const TarjetaContenido = ({ item, esTop10, onSeleccionar }) => {
    const seleccionar = () => onSeleccionar(item);

    const alPresionarTecla = (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            seleccionar();
        }
    };

    return (
        <div
            className="pelicula"
            role="button"
            tabIndex={0}
            aria-label={`Ver ${item.nombre}`}
            onClick={seleccionar}
            onKeyDown={alPresionarTecla}
        >
            {esTop10 && <span className="badge-popular">Top 10</span>}
            <img src={getImageUrl(item.imagen)} alt={item.nombre} title={item.nombre} loading="lazy" />
            <div className="pelicula-play-overlay">
                <span className="pelicula-play-icono">▶</span>
            </div>
        </div>
    );
};

export default TarjetaContenido;
