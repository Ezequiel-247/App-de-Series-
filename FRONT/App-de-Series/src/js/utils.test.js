import { API_URL } from "./config";
import {
    construirAvatarUrl,
    esNombreValido,
    getEmbedUrl,
    getImageUrl,
    asegurarListaPerfiles,
    agregarSinDuplicados,
    esEmailValido,
    esContraseñaValida,
} from "./utils";

describe("validaciones de formularios", () => {
    it.each([
        ["Ana", true],
        ["  Ana  ", true],
        ["Al", false],
        ["NombreMuyLargoDeMas", false],
    ])("esNombreValido(%j) -> %s", (nombre, esperado) => {
        expect(esNombreValido(nombre)).toBe(esperado);
    });

    it.each([
        ["ana@mail.com", true],
        ["ana@mail", false],
        ["ana mail@x.com", false],
    ])("esEmailValido(%j) -> %s", (email, esperado) => {
        expect(esEmailValido(email)).toBe(esperado);
    });

    it("la contraseña debe tener entre 8 y 20 caracteres (igual que el back)", () => {
        expect(esContraseñaValida("1234567")).toBe(false);
        expect(esContraseñaValida("12345678")).toBe(true);
        expect(esContraseñaValida("a".repeat(20))).toBe(true);
        expect(esContraseñaValida("a".repeat(21))).toBe(false);
    });
});

describe("URLs de imágenes y videos", () => {
    it("getImageUrl deja las URLs externas como están", () => {
        expect(getImageUrl("https://cdn.com/a.jpg")).toBe("https://cdn.com/a.jpg");
    });

    it("getImageUrl arma la URL del back bajo /images", () => {
        expect(getImageUrl("poster.jpg")).toBe(`${API_URL}/images/poster.jpg`);
        expect(getImageUrl("/images/poster.jpg")).toBe(`${API_URL}/images/poster.jpg`);
    });

    it("construirAvatarUrl resuelve rutas relativas y externas", () => {
        expect(construirAvatarUrl({ url: "/images/a.png" })).toBe(`${API_URL}/images/a.png`);
        expect(construirAvatarUrl({ url: "https://x.com/a.png" })).toBe("https://x.com/a.png");
        expect(construirAvatarUrl(undefined)).toBe("");
    });

    it("getEmbedUrl convierte un link de YouTube en embed con autoplay", () => {
        expect(getEmbedUrl("https://www.youtube.com/watch?v=abc123&t=10")).toBe(
            "https://www.youtube.com/embed/abc123?autoplay=1"
        );
        expect(getEmbedUrl("")).toBe("");
    });
});

describe("listas", () => {
    it("asegurarListaPerfiles acepta array u objeto { perfiles }", () => {
        expect(asegurarListaPerfiles([{ id: 1 }])).toHaveLength(1);
        expect(asegurarListaPerfiles({ perfiles: [{ id: 1 }, { id: 2 }] })).toHaveLength(2);
        expect(asegurarListaPerfiles({ error: "x" })).toEqual([]);
    });

    it("agregarSinDuplicados no repite ítems por id", () => {
        const lista = [{ id: 1 }];
        expect(agregarSinDuplicados(lista, { id: 1 })).toBe(lista);
        expect(agregarSinDuplicados(lista, { id: 2 })).toEqual([{ id: 1 }, { id: 2 }]);
    });
});
