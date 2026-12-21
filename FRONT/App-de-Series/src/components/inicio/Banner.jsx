import { getImageUrl } from "../../js/utils";

// Contenido destacado arriba de todo: título, descripción, acciones y póster
const Banner = ({ destacada, mostrarTextos, onReproducir, onInfo, onAgregarLista }) => (
    <aside id="banner-destacado" className="background--banner">
        {destacada && (
            <div
                className="banner-fondo-blur"
                style={{ backgroundImage: `url(${getImageUrl(destacada.imagen)})` }}
            />
        )}
        <div className="banner">
            <div className="imagotipo">
                <div className="imagotipo--info">
                    {destacada && (
                        <>
                            {mostrarTextos && (
                                <>
                                    {destacada.esPopular && (
                                        <div className="banner-etiqueta">
                                            <span className="banner-etiqueta-numero">TOP</span>
                                            <span className="banner-etiqueta-texto">Popular en CineVerse</span>
                                        </div>
                                    )}
                                    <h1 className="titulo-destacada">{destacada.nombre}</h1>
                                    <p className="descripcion-destacada">{destacada.descripcion}</p>
                                </>
                            )}
                            <div className="botones-banner">
                                <button className="boton-play" onClick={onReproducir}>⏵ Reproducir</button>
                                <button className="boton-info" onClick={onInfo}>ⓘ Más Información</button>
                            </div>
                            <button className="boton-lista" onClick={onAgregarLista}>+ Mi Lista</button>
                        </>
                    )}
                </div>
            </div>

            {/* Columna derecha — póster */}
            {destacada && (
                <div className="banner-poster">
                    <img src={getImageUrl(destacada.imagen)} alt={destacada.nombre} />
                </div>
            )}
        </div>
    </aside>
);

export default Banner;
