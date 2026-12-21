import { screen } from "@testing-library/react";
import RutaProtegida from "./RutaProtegida";
import { renderConApp, crearTokenFalso } from "../test/utils";
import { guardarSesion } from "../js/sesion";

const rutas = {
    "/inicio": <RutaProtegida requierePerfil><p>Catálogo</p></RutaProtegida>,
    "/perfil": <RutaProtegida><p>Perfiles</p></RutaProtegida>,
};

describe("RutaProtegida", () => {
    it("sin sesión redirige al login", () => {
        renderConApp(rutas, { ruta: "/perfil" });
        expect(screen.getByTestId("ubicacion")).toHaveTextContent("/login");
    });

    it("con un token vencido también redirige al login", () => {
        guardarSesion({ id: 1 }, crearTokenFalso({ expEnSegundos: -60 }), true);
        renderConApp(rutas, { ruta: "/perfil" });
        expect(screen.getByTestId("ubicacion")).toHaveTextContent("/login");
    });

    it("con sesión muestra la página", () => {
        guardarSesion({ id: 1 }, crearTokenFalso(), true);
        renderConApp(rutas, { ruta: "/perfil" });
        expect(screen.getByText("Perfiles")).toBeInTheDocument();
    });

    it("si la ruta requiere perfil y no hay uno elegido, manda a elegirlo", () => {
        guardarSesion({ id: 1 }, crearTokenFalso(), true);
        renderConApp({ ...rutas, "/perfil": <p>Perfiles</p> }, { ruta: "/inicio" });
        expect(screen.getByText("Perfiles")).toBeInTheDocument();
    });

    it("con sesión y perfil elegido muestra el catálogo", () => {
        guardarSesion({ id: 1 }, crearTokenFalso(), true);
        localStorage.setItem("perfilSeleccionado", JSON.stringify({ id: 3, nombre: "Ana" }));
        renderConApp(rutas, { ruta: "/inicio" });
        expect(screen.getByText("Catálogo")).toBeInTheDocument();
    });
});
