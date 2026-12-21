import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Login";
import { renderConApp, crearTokenFalso, respuestaJson } from "../test/utils";

const completarYEnviar = async ({ recordarme = false } = {}) => {
    await userEvent.type(screen.getByLabelText("Usuario"), "ana@mail.com");
    await userEvent.type(screen.getByLabelText("Contraseña"), "password123");
    if (recordarme) await userEvent.click(screen.getByLabelText("Recordarme"));
    await userEvent.click(screen.getByRole("button", { name: "Ingresar" }));
};

describe("Login", () => {
    it("muestra el error que devuelve el back", async () => {
        vi.stubGlobal("fetch", vi.fn(() => respuestaJson({ error: "Credenciales incorrectas" }, 401)));
        renderConApp({ "/login": <Login /> }, { ruta: "/login" });

        await completarYEnviar();

        expect(await screen.findByText("Credenciales incorrectas")).toBeInTheDocument();
    });

    it("muestra un mensaje claro si no hay conexión con el servidor", async () => {
        vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
        renderConApp({ "/login": <Login /> }, { ruta: "/login" });

        await completarYEnviar();

        expect(await screen.findByText("No se pudo conectar con el servidor")).toBeInTheDocument();
    });

    it.each([
        [false, "sessionStorage"],
        [true, "localStorage"],
    ])("con Recordarme=%s guarda la sesión en %s y va a perfiles", async (recordarme, almacen) => {
        const token = crearTokenFalso();
        const fetchMock = vi.fn()
            .mockImplementationOnce(() => respuestaJson({ usuario: { id: 5, nombre: "Ana" }, token }))
            .mockImplementationOnce(() => respuestaJson([{ id: 1, nombre_perfil: "Ana" }]));
        vi.stubGlobal("fetch", fetchMock);
        renderConApp({ "/login": <Login /> }, { ruta: "/login" });

        await completarYEnviar({ recordarme });

        await waitFor(() => expect(screen.getByTestId("ubicacion")).toHaveTextContent("/perfil"));
        expect(window[almacen].getItem("token")).toBe(token);
        expect(JSON.parse(fetchMock.mock.calls[0][1].body).recordarme).toBe(recordarme);
    });

    it("sin perfiles creados va directo a crear uno", async () => {
        vi.stubGlobal("fetch", vi.fn()
            .mockImplementationOnce(() => respuestaJson({ usuario: { id: 5 }, token: crearTokenFalso() }))
            .mockImplementationOnce(() => respuestaJson([])));
        renderConApp({ "/login": <Login /> }, { ruta: "/login" });

        await completarYEnviar();

        await waitFor(() => expect(screen.getByTestId("ubicacion")).toHaveTextContent("/perfil/nuevo"));
    });
});
