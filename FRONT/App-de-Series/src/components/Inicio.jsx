import React from "react";
import { useInicio } from "../hooks/useInicio";
import "../style/Inicio.css"; 
import Footer from "./Footer";

const Inicio = () => {
    const {
        contenido,
        destacada,
        setDestacada,
        miLista,
        mostrarIntro,
        mostrarTrailer,
        setMostrarTrailer,
        mostrarInfo,
        setMostrarInfo,
        perfilNombre,
        busqueda,
        listaRef,
        peliculasRef,
        seriesRef,
        agregarAMiLista,
        handleSeleccionBusqueda,
        getEmbedUrl,
        getImageUrl,
        handleScroll
    } = useInicio();

    const peliculas = contenido.filter(item => item.tipo === "pelicula");
    const series = contenido.filter(item => item.tipo === "serie");

    // Filtrar contenido si hay búsqueda
    const resultadosBusqueda = busqueda 
        ? contenido.filter(item => item.nombre.toLowerCase().includes(busqueda.toLowerCase()))
        : [];

    // Componente Banner reutilizable para poder cambiarlo de lugar
    const Banner = () => (
        <aside id="banner-destacado" className="background--banner">
            <div className="banner">
                <div className="imagotipo">
                    <div className="imagotipo--info">
                        {destacada && (
                            <>
                                {!busqueda && (
                                    <>
                                        <h1 className="titulo-destacada">{destacada.nombre}</h1>
                                        <p className="descripcion-destacada">{destacada.descripcion}</p>
                                    </>
                                )}
                                <div className="botones-banner">
                                    <button className="boton-play" onClick={() => setMostrarTrailer(true)}>⏵ Reproducir</button>
                                    <button className="boton-info" onClick={() => setMostrarInfo(true)}>ⓘ Más Información</button>
                                </div>
                                <button className="boton-lista" onClick={agregarAMiLista}>+ Mi Lista</button>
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

    return (
        <div className="inicio-page">
            {mostrarIntro && (
                <div className="intro-overlay">
                    <h1 className="intro-texto">Bienvenido/A {perfilNombre}</h1>
                </div>
            )}

            {/* Modal del Trailer */}
            {mostrarTrailer && destacada?.trailerUrl && (
                <div className="trailer-overlay" onClick={() => setMostrarTrailer(false)}>
                    <div className="trailer-container">
                        <button className="close-trailer" onClick={() => setMostrarTrailer(false)}>✕</button>
                        <iframe 
                            src={getEmbedUrl(destacada.trailerUrl)} 
                            title={destacada.nombre} 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}

            {/* Modal de Información */}
            {mostrarInfo && destacada && (
                <div className="info-overlay" onClick={() => setMostrarInfo(false)}>
                    <div className="info-container" onClick={(e) => e.stopPropagation()}>
                        <button className="close-info" onClick={() => setMostrarInfo(false)}>✕</button>
                        <h2 className="info-titulo">{destacada.nombre}</h2>
                        <div className="info-meta">
                            <span className="info-anio">{destacada.fecha_estreno?.split('-')[0]}</span>
                            <span className="info-tipo">{destacada.tipo === 'pelicula' ? 'Película' : 'Serie'}</span>
                        </div>
                        <p className="info-descripcion">{destacada.descripcion}</p>
                    </div>
                </div>
            )}

            {busqueda ? (
                <>
                    {/* Si hay búsqueda: Resultados PRIMERO */}
                    <main className="catalogos" style={{ paddingTop: "80px", minHeight: "auto" }}>
                        <section className="catalogos--peliculas">
                        <h1>Resultados para: "{busqueda}"</h1>
                        <div className="resultados-grid">
                            {resultadosBusqueda.length > 0 ? resultadosBusqueda.map((item) => (
                                <div key={item.id} className="pelicula" onClick={() => handleSeleccionBusqueda(item)}>
                                    <img src={getImageUrl(item.imagen)} alt={item.nombre} title={item.nombre} />
                                </div>
                            )) : (
                                <p style={{ padding: "20px", fontSize: "1.2rem" }}>No se encontraron títulos con ese nombre.</p>
                            )}
                        </div>
                        </section>
                    </main>
                    {/* Banner DESPUÉS para acciones */}
                    <Banner />
                </>
            ) : (
                <>
                    {/* Si NO hay búsqueda: Banner PRIMERO */}
                    <Banner />
                    <main className="catalogos">
                        {miLista.length > 0 && (
                            <section className="catalogos--peliculas">
                                <h1>Mi Lista</h1>
                                <div className="slider-wrapper">
                                    <button className="slider-arrow left" onClick={() => handleScroll(listaRef, 'left')}>‹</button>
                                    <div className="peliculas" id="milista" ref={listaRef}>
                                        {miLista.map((item) => (
                                            <div 
                                                key={item.id || item.nombre} 
                                                className="pelicula"
                                                onClick={() => setDestacada(item)}
                                            >
                                                <img src={getImageUrl(item.imagen)} alt={item.nombre} title={item.nombre} />
                                            </div>
                                        ))}
                                    </div>
                                    <button className="slider-arrow right" onClick={() => handleScroll(listaRef, 'right')}>›</button>
                                </div>
                            </section>
                        )}
                        <section className="catalogos--peliculas">
                            <h1>Películas</h1>
                            <div className="slider-wrapper">
                                <button className="slider-arrow left" onClick={() => handleScroll(peliculasRef, 'left')}>‹</button>
                                <div className="peliculas" id="peliculas" ref={peliculasRef}>
                                    {peliculas.length > 0 ? peliculas.map((item) => (
                                        <div 
                                            key={item.id || item.nombre} 
                                            className="pelicula" 
                                            onClick={() => setDestacada(item)}
                                        >
                                            <img src={getImageUrl(item.imagen)} alt={item.nombre} title={item.nombre} />
                                        </div>
                                    )) : <p style={{padding: "10px"}}>No hay películas disponibles.</p>}
                                </div>
                                <button className="slider-arrow right" onClick={() => handleScroll(peliculasRef, 'right')}>›</button>
                            </div>
                        </section>
                        <section className="catalogos--peliculas">
                            <h1>Series</h1>
                            <div className="slider-wrapper">
                                <button className="slider-arrow left" onClick={() => handleScroll(seriesRef, 'left')}>‹</button>
                                <div className="peliculas" id="series" ref={seriesRef}>
                                    {series.length > 0 ? series.map((item) => (
                                        <div 
                                            key={item.id || item.nombre} 
                                            className="pelicula"
                                            onClick={() => setDestacada(item)}
                                        >
                                            <img src={getImageUrl(item.imagen)} alt={item.nombre} title={item.nombre} />
                                        </div>
                                    )) : <p style={{padding: "10px"}}>No hay series disponibles.</p>}
                                </div>
                                <button className="slider-arrow right" onClick={() => handleScroll(seriesRef, 'right')}>›</button>
                            </div>
                        </section>
                    </main>
                </>
            )}
            <Footer />
        </div>
    );
};

export default Inicio;
