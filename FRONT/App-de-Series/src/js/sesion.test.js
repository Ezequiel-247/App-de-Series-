import { guardarSesion, leerSesion, borrarSesion, obtenerToken } from "./sesion";
import { tokenVencido } from "./tokens";
import { crearTokenFalso } from "../test/utils";

const usuario = { id: 1, nombre: "Ana" };

describe("tokenVencido", () => {
    it("detecta tokens vigentes, vencidos y malformados", () => {
        expect(tokenVencido(crearTokenFalso({ expEnSegundos: 3600 }))).toBe(false);
        expect(tokenVencido(crearTokenFalso({ expEnSegundos: -10 }))).toBe(true);
        expect(tokenVencido("no-es-un-jwt")).toBe(true);
        expect(tokenVencido(null)).toBe(true);
    });
});

describe("sesión y Recordarme", () => {
    it("con Recordarme guarda en localStorage", () => {
        const token = crearTokenFalso();
        guardarSesion(usuario, token, true);

        expect(localStorage.getItem("token")).toBe(token);
        expect(sessionStorage.getItem("token")).toBeNull();
        expect(leerSesion()).toEqual({ user: usuario, token });
    });

    it("sin Recordarme guarda en sessionStorage", () => {
        const token = crearTokenFalso();
        guardarSesion(usuario, token, false);

        expect(sessionStorage.getItem("token")).toBe(token);
        expect(localStorage.getItem("token")).toBeNull();
        expect(obtenerToken()).toBe(token);
    });

    it("un login nuevo borra la sesión guardada en el otro almacén", () => {
        guardarSesion(usuario, crearTokenFalso(), true);
        guardarSesion(usuario, crearTokenFalso(), false);
        expect(localStorage.getItem("token")).toBeNull();
    });

    it("una sesión con token vencido se descarta al leerla", () => {
        guardarSesion(usuario, crearTokenFalso({ expEnSegundos: -1 }), true);
        localStorage.setItem("perfilSeleccionado", "{}");

        expect(leerSesion()).toEqual({ user: null, token: null });
        expect(localStorage.getItem("token")).toBeNull();
        expect(localStorage.getItem("perfilSeleccionado")).toBeNull();
    });

    it("borrarSesion limpia todo", () => {
        guardarSesion(usuario, crearTokenFalso(), true);
        borrarSesion();
        expect(obtenerToken()).toBeNull();
    });
});
