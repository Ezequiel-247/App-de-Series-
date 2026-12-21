import TarjetaContenido from "./TarjetaContenido";

// Vista de página completa en grilla (resultados de búsqueda o un género). `acciones` va arriba del título.
const GrillaContenido = ({ titulo, items, mensajeVacio, esTop10, onSeleccionar, acciones, ocupaPantalla = false }) => (
    <main className={`catalogos catalogos--pagina ${ocupaPantalla ? "catalogos--pantalla-completa" : ""}`}>
        <section className="catalogos--peliculas">
            {acciones}
            <h1>{titulo}</h1>
            <div className="resultados-grid">
                {items.length > 0
                    ? items.map((item) => (
                        <TarjetaContenido
                            key={item.id}
                            item={item}
                            esTop10={esTop10(item)}
                            onSeleccionar={onSeleccionar}
                        />
                    ))
                    : <p className="catalogo-vacio">{mensajeVacio}</p>}
            </div>
        </section>
    </main>
);

export default GrillaContenido;
