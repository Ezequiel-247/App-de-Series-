import { useInicio } from "../hooks/useInicio";
import { separarPorTipo, buscarPorNombre, crearEsTop10, generosConPoster } from "../js/catalogo";
import "../style/Inicio.css";
import Footer from "./Footer";
import IntroBienvenida from "./inicio/IntroBienvenida";
import Banner from "./inicio/Banner";
import Carrusel from "./inicio/Carrusel";
import GrillaContenido from "./inicio/GrillaContenido";
import GenerosGrid from "./inicio/GenerosGrid";
import ModalTrailer from "./inicio/ModalTrailer";
import ModalInfo from "./inicio/ModalInfo";
import Aviso from "./inicio/Aviso";

const Inicio = () => {
    const {
        contenido,
        generos,
        generoSeleccionado,
        seleccionarGenero,
        limpiarGenero,
        destacada,
        miLista,
        mostrarIntro,
        saltarIntro,
        mostrarTrailer,
        reproducir,
        cerrarTrailer,
        mostrarInfo,
        abrirInfo,
        cerrarInfo,
        perfilNombre,
        perfilAvatar,
        busqueda,
        agregarAMiLista,
        verContenido,
        error,
        mensaje
    } = useInicio();

    const { peliculas, series } = separarPorTipo(contenido);
    const esTop10 = crearEsTop10(peliculas, series);

    // Qué se muestra en el cuerpo: búsqueda > género elegido > catálogo completo
    const renderCuerpo = () => {
        if (busqueda) {
            return (
                <GrillaContenido
                    titulo={`Resultados para: "${busqueda}"`}
                    items={buscarPorNombre(contenido, busqueda)}
                    mensajeVacio="No se encontraron títulos con ese nombre."
                    esTop10={esTop10}
                    onSeleccionar={verContenido}
                    ocupaPantalla
                />
            );
        }

        if (generoSeleccionado) {
            const genero = generos.find((g) => g.id === generoSeleccionado);
            return (
                <GrillaContenido
                    titulo={genero?.nombre || ""}
                    items={contenido.filter((item) => item.generoId === generoSeleccionado)}
                    mensajeVacio="Todavía no hay contenido cargado en este género."
                    esTop10={esTop10}
                    onSeleccionar={verContenido}
                    acciones={<button className="boton-volver-genero" onClick={limpiarGenero}>← Volver</button>}
                />
            );
        }

        return (
            <>
                <Banner
                    destacada={destacada}
                    mostrarTextos
                    onReproducir={reproducir}
                    onInfo={abrirInfo}
                    onAgregarLista={agregarAMiLista}
                />
                <main className="catalogos">
                    {generos.length > 0 && (
                        <GenerosGrid generos={generosConPoster(generos, contenido)} onSeleccionar={seleccionarGenero} />
                    )}
                    {miLista.length > 0 && (
                        <Carrusel id="milista" titulo="Mi Lista" items={miLista} esTop10={esTop10} onSeleccionar={verContenido} />
                    )}
                    <Carrusel
                        id="peliculas"
                        titulo="Películas"
                        items={peliculas}
                        mensajeVacio="No hay películas disponibles."
                        esTop10={esTop10}
                        onSeleccionar={verContenido}
                    />
                    <Carrusel
                        id="series"
                        titulo="Series"
                        items={series}
                        mensajeVacio="No hay series disponibles."
                        esTop10={esTop10}
                        onSeleccionar={verContenido}
                    />
                </main>
            </>
        );
    };

    return (
        <div className="inicio-page">
            {mostrarIntro && <IntroBienvenida nombre={perfilNombre} avatar={perfilAvatar} onSaltar={saltarIntro} />}

            {mostrarTrailer && destacada?.trailerUrl && <ModalTrailer contenido={destacada} onCerrar={cerrarTrailer} />}
            {mostrarInfo && destacada && <ModalInfo contenido={destacada} onCerrar={cerrarInfo} />}

            {renderCuerpo()}

            <Aviso texto={error || mensaje} tipo={error ? "error" : "exito"} />
            <Footer />
        </div>
    );
};

export default Inicio;
