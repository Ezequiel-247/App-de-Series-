import { useRef } from "react";
import TarjetaContenido from "./TarjetaContenido";

// Fila horizontal con flechas. Cada carrusel maneja su propio scroll (antes eran 3 refs en el hook).
const Carrusel = ({ id, titulo, items, mensajeVacio, esTop10, onSeleccionar }) => {
    const filaRef = useRef(null);

    const desplazar = (direccion) => {
        const distancia = window.innerWidth - 100;
        filaRef.current?.scrollBy({ left: direccion * distancia, behavior: "smooth" });
    };

    return (
        <section className="catalogos--peliculas">
            <h1>{titulo}</h1>
            <div className="slider-wrapper">
                <button className="slider-arrow left" onClick={() => desplazar(-1)} aria-label={`Anteriores de ${titulo}`}>‹</button>
                <div className="peliculas" id={id} ref={filaRef}>
                    {items.length > 0
                        ? items.map((item) => (
                            <TarjetaContenido
                                key={item.id || item.nombre}
                                item={item}
                                esTop10={esTop10(item)}
                                onSeleccionar={onSeleccionar}
                            />
                        ))
                        : <p className="catalogo-vacio catalogo-vacio--fila">{mensajeVacio}</p>}
                </div>
                <button className="slider-arrow right" onClick={() => desplazar(1)} aria-label={`Siguientes de ${titulo}`}>›</button>
            </div>
        </section>
    );
};

export default Carrusel;
