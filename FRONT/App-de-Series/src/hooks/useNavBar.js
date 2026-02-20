import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ES_DESARROLLO } from "../js/errorMessages";
const userDefault = "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png";

const useNavBar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [avatar, setAvatar] = useState(userDefault);
    const [scrolled, setScrolled] = useState(false); 
    const [mostrarBusqueda, setMostrarBusqueda] = useState(false);
    const [busqueda, setBusqueda] = useState("");
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [seccionPendiente, setSeccionPendiente] = useState(null);

    const isGuest = ["/", "/login", "/register"].includes(location.pathname);
    const isHidden = ["/perfil", "/perfil/nuevo"].includes(location.pathname);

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
    }, [isGuest]);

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
        setMenuAbierto(false);
    };

    const scrollToSection = (id) => {
        if (location.pathname !== "/inicio") {
            navigate("/inicio");
            setSeccionPendiente(id);
        } else {
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: "smooth" });
        }
        setMenuAbierto(false);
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

    const toggleMenu = () => setMenuAbierto(prev => !prev);

    return {
        avatar,
        scrolled,
        mostrarBusqueda,
        setMostrarBusqueda,
        busqueda,
        menuAbierto,
        setMenuAbierto,
        isGuest,
        isHidden,
        scrollToTop,
        scrollToSection,
        handleSearch,
        toggleMenu
    };
};

export { useNavBar };