import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { API_URL } from "../js/config";
import { ES_DESARROLLO } from "../js/errorMessages";
import { getEmbedUrl, getImageUrl, asegurarArray, agregarSinDuplicados, debeMostrarDestacada, getAuthHeaders } from "../js/utils";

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
    const [error, setError] = useState(null);
    const [perfilId, setPerfilId] = useState(null);
    const [mensaje, setMensaje] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();

    const listaRef = useRef(null);
    const peliculasRef = useRef(null);
    const seriesRef = useRef(null);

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

        if (!perfilStorage) {
            navigate("/perfil");
            return;
        }
        
        const perfil = JSON.parse(perfilStorage);
        setPerfilNombre(perfil.nombre);
        setPerfilId(perfil.id);

        const timer = setTimeout(() => {
            setMostrarIntro(false);
        }, 3000);

        const fetchContenido = async () => {
            try {
                const response = await fetch(`${API_URL}/contenido`);
                if (response.ok) {
                    const data = await response.json();
                    const arrayData = asegurarArray(data);
                    setContenido(arrayData);
                    
                    if (debeMostrarDestacada(arrayData, busqueda)) {
                        const random = arrayData[Math.floor(Math.random() * arrayData.length)];
                        setDestacada(random);
                    }
                }
            } catch (error) {
                if (ES_DESARROLLO) console.error("Error fetching contenido:", error);
            }
        };

        const fetchMiLista = async () => {
            try {
                const response = await fetch(`${API_URL}/perfil/${perfil.id}/lista`, {
                    headers: getAuthHeaders(),
                });
                if (response.ok) {
                    const data = await response.json();
                    setMiLista(asegurarArray(data));
                }
            } catch (error) {
                if (ES_DESARROLLO) console.error("Error fetching mi lista:", error);
            }
        };

        const fetchGeneros = async () => {
            try {
                const response = await fetch(`${API_URL}/genero`);
                if (response.ok) {
                    const data = await response.json();
                    setGeneros(asegurarArray(data));
                }
            } catch (error) {
                if (ES_DESARROLLO) console.error("Error fetching generos:", error);
            }
        };

        fetchContenido();
        fetchMiLista();
        fetchGeneros();
        return () => clearTimeout(timer);
    }, []);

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
            const response = await fetch(`${API_URL}/perfil/${perfilId}/lista`, {
                method: "POST",
                headers: { "Content-Type": "application/json", ...getAuthHeaders() },
                body: JSON.stringify({ contenidoId: destacada.id })
            });
            
            if (response.ok) {
                setError(null);
                setMensaje("¡Agregado a Mi Lista!");
                setMiLista(agregarSinDuplicados(miLista, destacada));
            } else {
                const data = await response.json();
                setError(data.error);
            }
        } catch (error) {
            if (ES_DESARROLLO) console.error("Error al agregar a la lista:", error);
            setError("Error de conexión. Inténtalo más tarde.");
        }
    };

    const handleSeleccionBusqueda = (item) => {
        setDestacada(item);
        navigate("/inicio");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleScroll = (ref, direction) => {
        if (ref.current) {
            const { current } = ref;
            const scrollAmount = window.innerWidth - 100;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return {
        contenido,
        generos,
        generoSeleccionado,
        seleccionarGenero,
        limpiarGenero,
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
        handleScroll,
        error,
        mensaje
    };
};