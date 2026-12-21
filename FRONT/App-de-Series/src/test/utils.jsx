import { render } from "@testing-library/react";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";
import { UserProvider } from "../context/UserContext";

// Muestra la ruta actual para poder verificar redirecciones
export const UbicacionActual = () => {
    const location = useLocation();
    return <p data-testid="ubicacion">{location.pathname}</p>;
};

/**
 * Renderiza con router en memoria + UserProvider.
 * `rutas` es un objeto { "/path": <Elemento/> }; se agrega una ruta comodín que muestra la ubicación.
 */
export const renderConApp = (rutas, { ruta = "/" } = {}) =>
    render(
        <MemoryRouter initialEntries={[ruta]}>
            <UserProvider>
                <Routes>
                    {Object.entries(rutas).map(([path, elemento]) => (
                        <Route key={path} path={path} element={elemento} />
                    ))}
                    <Route path="*" element={<UbicacionActual />} />
                </Routes>
            </UserProvider>
        </MemoryRouter>
    );

// Crea un JWT falso (sin firma válida) con el exp indicado, para probar el vencimiento
export const crearTokenFalso = ({ expEnSegundos = 3600 } = {}) => {
    const codificar = (obj) => btoa(JSON.stringify(obj)).replace(/=+$/, "");
    const exp = Math.floor(Date.now() / 1000) + expEnSegundos;
    return `${codificar({ alg: "HS256", typ: "JWT" })}.${codificar({ id: 1, exp })}.firma`;
};

// Respuesta de fetch simulada
export const respuestaJson = (data, status = 200) =>
    Promise.resolve(new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" },
    }));
