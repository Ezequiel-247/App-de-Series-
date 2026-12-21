import { getImageUrl } from "../../js/utils";

// Tarjetas de "Explorar por género", con un póster de fondo
const GenerosGrid = ({ generos, onSeleccionar }) => (
    <section className="catalogos--generos" id="generos">
        <h1>Explorar por género</h1>
        <div className="generos-grid">
            {generos.map((genero) => (
                <button
                    key={genero.id}
                    type="button"
                    className="genero-card"
                    style={genero.imagen ? { backgroundImage: `url(${getImageUrl(genero.imagen)})` } : undefined}
                    onClick={() => onSeleccionar(genero.id)}
                >
                    <div className="genero-card-overlay"></div>
                    <span className="genero-card-nombre">{genero.nombre}</span>
                </button>
            ))}
        </div>
    </section>
);

export default GenerosGrid;
