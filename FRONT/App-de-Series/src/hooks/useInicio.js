import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { DEFAULT_AVATAR_URL } from "../js/config";
import { apiFetch } from "../js/api";
import { ES_DESARROLLO } from "../js/errorMessages";
import { asegurarArray, agregarSinDuplicados, debeMostrarDestacada } from "../js/utils";

const DURACION_AVISO_MS = 3000;

export const useInicio = () => {
    const [contenido, setContenido] = useState([]);
    const [generos, setGeneros] = useState([]);
    const [generoSeleccionado, setGeneroSeleccionado] = useState(null);
    const [destacada, setDestacada] = useState(null);
    const [miLista, setMiLista] = useState([]);
    const [mostrarIntro, setMostrarIntro] = useState(true);
    const [mostrarTrailer, setMostrarTrailer] = useState(false);
    const [mostrarInfo, setMostrarInfo] = useState(false);
    const [perfilNombre, setPerfilNombre] = useState("");
    const [perfilAvatar, setPerfilAvatar] = useState(DEFAULT_AVATAR_URL);
    const [error, setError] = useState(null);
    const [perfilId, setPerfilId] = useState(null);
    const [mensaje, setMensaje] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();

    const query = new URLSearchParams(location.search);
    const busqueda = query.get("q");

    useEffect(() => {
        if (busqueda) {
            setDestacada(null);
            setMostrarTrailer(false);
            setMostrarInfo(false);
        }
    }, [busqueda]);

    useEffect(() => {
        window.scrollTo(0, 0);
        const perfilStorage = localStorage.getItem("perfilSeleccionado");

        if (!perfilStorage) return; // RutaProtegida ya redirige a la selección de perfil
        
        const perfil = JSON.parse(perfilStorage);
        setPerfilNombre(perfil.nombre);
        setPerfilId(perfil.id);
        if (perfil.avatar) setPerfilAvatar(perfil.avatar);

        // Debe coincidir con la duración total de la animación en Inicio.css (salida a los 3.3s + 0.6s)
        const timer = setTimeout(() => {
            setMostrarIntro(false);
        }, 3900);

        const fetchContenido = async () => {
            try {
                const data = await apiFetch("/contenido", { auth: false });
                const arrayData = asegurarArray(data);
                setContenido(arrayData);

                if (debeMostrarDestacada(arrayData, busqueda)) {
                    const random = arrayData[Math.floor(Math.random() * arrayData.length)];
                    setDestacada(random);
                }
            } catch (error) {
                if (ES_DESARROLLO) console.error("Error fetching contenido:", error);
            }
        };

        const fetchMiLista = async () => {
            try {
                const data = await apiFetch(`/perfil/${perfil.id}/lista`);
                setMiLista(asegurarArray(data));
            } catch (error) {
                if (ES_DESARROLLO) console.error("Error fetching mi lista:", error);
            }
        };

        const fetchGeneros = async () => {
            try {
                const data = await apiFetch("/genero", { auth: false });
                setGeneros(asegurarArray(data));
            } catch (error) {
                if (ES_DESARROLLO) console.error("Error fetching generos:", error);
            }
        };

        fetchContenido();
        fetchMiLista();
        fetchGeneros();
        return () => clearTimeout(timer);
        // Carga inicial: corre una sola vez al entrar. `busqueda` solo se lee para decidir el destacado
        // del primer render; los cambios de búsqueda posteriores los maneja el efecto de arriba.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Los avisos ("¡Agregado a Mi Lista!" o un error) se ocultan solos
    useEffect(() => {
        if (!mensaje && !error) return;
        const timer = setTimeout(() => {
            setMensaje(null);
            setError(null);
        }, DURACION_AVISO_MS);
        return () => clearTimeout(timer);
    }, [mensaje, error]);

    const seleccionarGenero = (generoId) => {
        setGeneroSeleccionado(generoId);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const limpiarGenero = () => setGeneroSeleccionado(null);

    const agregarAMiLista = async () => {
        setError(null);

        if (!destacada || !perfilId) {
            setError("Debes seleccionar un perfil primero.");
            return;
        }

        try {
            await apiFetch(`/perfil/${perfilId}/lista`, {
                method: "POST",
                body: { contenidoId: destacada.id },
            });

            setError(null);
            setMensaje("¡Agregado a Mi Lista!");
            setMiLista((lista) => agregarSinDuplicados(lista, destacada));
        } catch (error) {
            if (ES_DESARROLLO) console.error("Error al agregar a la lista:", error);
            setError(error.status ? error.message : "Error de conexión. Inténtalo más tarde.");
        }
    };

    // Selecciona un contenido de cualquier fila/grilla y lo lleva al banner de arriba.
    // Si venía de una búsqueda o de un género, vuelve al catálogo principal.
    const verContenido = (item) => {
        setDestacada(item);
        setGeneroSeleccionado(null);
        if (busqueda) navigate("/inicio");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const reproducir = () => {
        if (destacada?.trailerUrl) {
            setMostrarTrailer(true);
        } else {
            setError("Este título todavía no tiene tráiler disponible.");
        }
    };

    // useCallback: los modales los usan en un listener de teclado (Escape)
    const cerrarTrailer = useCallback(() => setMostrarTrailer(false), []);
    const cerrarInfo = useCallback(() => setMostrarInfo(false), []);

    return {
        contenido,
        generos,
        generoSeleccionado,
        seleccionarGenero,
        limpiarGenero,
        destacada,
        miLista,
        mostrarIntro,
        saltarIntro: () => setMostrarIntro(false),
        mostrarTrailer,
        reproducir,
        cerrarTrailer,
        mostrarInfo,
        abrirInfo: () => setMostrarInfo(true),
        cerrarInfo,
        perfilNombre,
        perfilAvatar,
        busqueda,
        agregarAMiLista,
        verContenido,
        error,
        mensaje
    };
};