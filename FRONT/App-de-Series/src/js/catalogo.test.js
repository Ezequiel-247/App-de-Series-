import { separarPorTipo, buscarPorNombre, crearEsTop10, generosConPoster } from "./catalogo";

const peli = (id, extra = {}) => ({ id, nombre: `Peli ${id}`, tipo: "pelicula", ...extra });
const serie = (id, extra = {}) => ({ id, nombre: `Serie ${id}`, tipo: "serie", ...extra });

describe("separarPorTipo", () => {
    it("separa películas de series", () => {
        const { peliculas, series } = separarPorTipo([peli(1), serie(2), peli(3)]);
        expect(peliculas.map((p) => p.id)).toEqual([1, 3]);
        expect(series.map((s) => s.id)).toEqual([2]);
    });
});

describe("buscarPorNombre", () => {
    const contenido = [{ id: 1, nombre: "Breaking Bad" }, { id: 2, nombre: "Dark" }];

    it("no distingue mayúsculas y busca coincidencias parciales", () => {
        expect(buscarPorNombre(contenido, "BREAK").map((c) => c.id)).toEqual([1]);
        expect(buscarPorNombre(contenido, "ar").map((c) => c.id)).toEqual([2]);
    });

    it("sin texto devuelve una lista vacía", () => {
        expect(buscarPorNombre(contenido, "")).toEqual([]);
        expect(buscarPorNombre(contenido, null)).toEqual([]);
    });
});

describe("crearEsTop10", () => {
    it("marca como Top 10 solo los primeros 10 populares de cada tipo", () => {
        const peliculas = Array.from({ length: 12 }, (_, i) => peli(i + 1, { esPopular: true }));
        const series = [serie(100, { esPopular: true }), serie(101, { esPopular: false })];
        const esTop10 = crearEsTop10(peliculas, series);

        expect(esTop10(peliculas[0])).toBe(true);
        expect(esTop10(peliculas[9])).toBe(true);
        expect(esTop10(peliculas[10])).toBe(false); // el 11° popular queda afuera
        expect(esTop10(series[0])).toBe(true);
        expect(esTop10(series[1])).toBe(false);
    });

    it("no confunde ids iguales entre películas y series", () => {
        const esTop10 = crearEsTop10([peli(1, { esPopular: true })], [serie(1)]);
        expect(esTop10(serie(1))).toBe(false);
    });
});

describe("generosConPoster", () => {
    it("usa el primer contenido del género como póster", () => {
        const generos = [{ id: 2, nombre: "Drama" }];
        const contenido = [peli(1, { generoId: 2, imagen: "a.jpg" }), peli(2, { generoId: 2, imagen: "b.jpg" })];
        expect(generosConPoster(generos, contenido)[0].imagen).toBe("a.jpg");
    });

    it("respeta el póster preferido configurado para el género", () => {
        const generos = [{ id: 1, nombre: "Acción" }];
        const contenido = [
            peli(1, { generoId: 1, imagen: "otra.jpg" }),
            peli(2, { generoId: 1, nombre: "Jurassic Park", imagen: "jurassic.jpg" }),
        ];
        expect(generosConPoster(generos, contenido)[0].imagen).toBe("jurassic.jpg");
    });

    it("si el género no tiene contenido, la imagen es null", () => {
        expect(generosConPoster([{ id: 9, nombre: "Vacío" }], [])[0].imagen).toBeNull();
    });
});
