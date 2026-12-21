import { apiFetch, ApiError, alExpirarSesion } from "./api";
import { API_URL } from "./config";
import { respuestaJson } from "../test/utils";

describe("apiFetch", () => {
    it("arma la URL, manda el token guardado y devuelve el JSON", async () => {
        localStorage.setItem("token", "mi-token");
        const fetchMock = vi.fn(() => respuestaJson([{ id: 1 }]));
        vi.stubGlobal("fetch", fetchMock);

        const data = await apiFetch("/contenido");

        expect(data).toEqual([{ id: 1 }]);
        const [url, opciones] = fetchMock.mock.calls[0];
        expect(url).toBe(`${API_URL}/contenido`);
        expect(opciones.headers.Authorization).toBe("Bearer mi-token");
    });

    it("serializa el body y agrega Content-Type", async () => {
        const fetchMock = vi.fn(() => respuestaJson({ ok: true }));
        vi.stubGlobal("fetch", fetchMock);

        await apiFetch("/usuario", { method: "POST", body: { nombre: "Ana" }, auth: false });

        const [, opciones] = fetchMock.mock.calls[0];
        expect(opciones.method).toBe("POST");
        expect(opciones.body).toBe(JSON.stringify({ nombre: "Ana" }));
        expect(opciones.headers["Content-Type"]).toBe("application/json");
        expect(opciones.headers.Authorization).toBeUndefined();
    });

    it("lanza ApiError con el mensaje y el status del back", async () => {
        vi.stubGlobal("fetch", vi.fn(() => respuestaJson({ error: "Ya existe un perfil con ese nombre" }, 409)));

        const error = await apiFetch("/x").catch((e) => e);

        expect(error).toBeInstanceOf(ApiError);
        expect(error.status).toBe(409);
        expect(error.message).toBe("Ya existe un perfil con ese nombre");
    });

    it("ante un 401 con token avisa que la sesión expiró", async () => {
        localStorage.setItem("token", "vencido");
        vi.stubGlobal("fetch", vi.fn(() => respuestaJson({ error: "Token no válido" }, 401)));
        const alExpirar = vi.fn();
        const desuscribir = alExpirarSesion(alExpirar);

        await apiFetch("/perfil/1").catch(() => {});

        expect(alExpirar).toHaveBeenCalledTimes(1);
        desuscribir();
    });

    it("un 401 del login (sin token) no dispara el aviso de sesión expirada", async () => {
        vi.stubGlobal("fetch", vi.fn(() => respuestaJson({ error: "Credenciales incorrectas" }, 401)));
        const alExpirar = vi.fn();
        const desuscribir = alExpirarSesion(alExpirar);

        await apiFetch("/usuario/login", { method: "POST", body: {}, auth: false }).catch(() => {});

        expect(alExpirar).not.toHaveBeenCalled();
        desuscribir();
    });
});
