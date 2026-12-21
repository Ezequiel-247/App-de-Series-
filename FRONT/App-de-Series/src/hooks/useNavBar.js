import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ES_DESARROLLO } from "../js/errorMessages";
import { DEFAULT_AVATAR_URL } from "../js/config";

const useNavBar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [avatar, setAvatar] = useState(DEFAULT_AVATAR_URL);
    const [scrolled, setScrolled] = useState(false); 
    const [mostrarBusqueda, setMostrarBusqueda] = useState(false);
    const [busqueda, setBusqueda] = useState("");
    const [seccionPendiente, setSeccionPendiente] = useState(null);

    const isGuest = ["/", "/login", "/register"].includes(location.pathname);
    // En las pantallas de perfiles y en la 404 (cualquier ruta desconocida) no se muestra el NavBar
    const RUTAS_CON_NAVBAR = ["/", "/login", "/register", "/inicio"];
    const isHidden = !RUTAS_CON_NAVBAR.includes(location.pathname);

    useEffect(() => {
        if (!isGuest) {
            const perfilGuardado = localStorage.getItem("perfilSeleccionado");
            if (perfilGuardado) {
                try {
                    const perfil = JSON.parse(perfilGuardado);
                    if (perfil.avatar) setAvatar(perfil.avatar);
                } catch (error) {
                    if (ES_DESARROLLO) console.error("Error leyendo localStorage:", error);
                }
            }
        }
    }, [isGuest, location.pathname]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const query = new URLSearchParams(location.search);
        const q = query.get("q");
        setBusqueda(q || "");
    }, [location.search]);

    useEffect(() => {
        if (location.pathname === "/inicio" && seccionPendiente) {
            const element = document.getElementById(seccionPendiente);
            if (element) element.scrollIntoView({ behavior: "smooth" });
            setSeccionPendiente(null);
        }
    }, [location.pathname, seccionPendiente]);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const scrollToSection = (id) => {
        if (location.pathname !== "/inicio") {
            navigate("/inicio");
            setSeccionPendiente(id);
        } else {
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const handleSearch = (e) => {
        const valor = e.target.value;
        setBusqueda(valor);
        if (valor.length > 0) {
            navigate(`/inicio?q=${valor}`);
        } else {
            navigate('/inicio');
        }
    };

    return {
        avatar,
        scrolled,
        mostrarBusqueda,
        setMostrarBusqueda,
        busqueda,
        isGuest,
        isHidden,
        scrollToTop,
        scrollToSection,
        handleSearch
    };
};

export { useNavBar };