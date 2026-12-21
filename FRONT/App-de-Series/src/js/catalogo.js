// Funciones puras para armar el catálogo de Inicio a partir del contenido cargado.

const separarPorTipo = (contenido) => ({
    peliculas: contenido.filter((item) => item.tipo === "pelicula"),
    series: contenido.filter((item) => item.tipo === "serie"),
});

const buscarPorNombre = (contenido, texto) => {
    if (!texto) return [];
    const buscado = texto.toLowerCase();
    return contenido.filter((item) => item.nombre.toLowerCase().includes(buscado));
};

// Máximo 10 "Top 10" por categoría (como en las plataformas de streaming), no todo lo marcado esPopular.
// Devuelve una función que dice si un ítem está en su Top 10.
const crearEsTop10 = (peliculas, series) => {
    const top10 = (lista) => new Set(lista.filter((item) => item.esPopular).slice(0, 10).map((item) => item.id));
    const ids = { pelicula: top10(peliculas), serie: top10(series) };
    return (item) => Boolean(ids[item.tipo]?.has(item.id));
};

// Un póster representativo por género, tomado del contenido ya cargado (sin pedir nada nuevo al backend).
// Para algunos géneros preferimos un título puntual en vez del primero que aparezca.
const POSTER_PREFERIDO_POR_GENERO = { 1: "Jurassic Park" };

const generosConPoster = (generos, contenido) =>
    generos.map((genero) => {
        const nombrePreferido = POSTER_PREFERIDO_POR_GENERO[genero.id];
        const preferido = nombrePreferido && contenido.find((item) => item.nombre === nombrePreferido);
        const elegido = preferido || contenido.find((item) => item.generoId === genero.id);
        return { ...genero, imagen: elegido?.imagen || null };
    });

export { separarPorTipo, buscarPorNombre, crearEsTop10, generosConPoster };
