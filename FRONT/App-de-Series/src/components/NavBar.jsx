import React from "react";
import { Link } from "react-router-dom";
import { useNavBar } from "../hooks/useNavBar";
import "../style/Nav.css";
import "../style/Inicio.css";

import netflixLogo from "../Multimedia/netflix.png";
import lupa from "../Multimedia/lupa.svg";

const NavBar = () => {
    const {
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
    } = useNavBar();

    if (isHidden) return null;

    // Vista para invitados (Landing, Login, Register)
    if (isGuest) {
        return (
            <nav className="nav-guest">
                <div className="logo">
                    <Link to="/">
                        <img src={netflixLogo} alt="Netflix" />
                    </Link>
                </div>
                <div className="nav-links">
                    <Link to="/login" className="btn-login" style={{textDecoration: 'none', color: 'white', backgroundColor: '#e50914', padding: '7px 17px', borderRadius: '3px'}}>Iniciar Sesión</Link>
                </div>
            </nav>
        );
    }

    // Vista principal (Usuario logueado)
    return (
        <>
            <div className={`nav-container ${scrolled ? "nav-black" : ""}`}>
                <nav className="menu">
                    <div className="navegacion">
                        <Link to="/inicio">
                            <img
                                src={netflixLogo}
                                alt="Logo"
                                className="logo"
                                onClick={scrollToTop}
                            />
                        </Link>

                        {/* Menú de escritorio */}
                        <ul className="navegacion--lista">
                            <li onClick={scrollToTop}>Inicio</li>
                            <li onClick={() => scrollToSection('generos')}>Géneros</li>
                            <li onClick={() => scrollToSection('series')}>Series</li>
                            <li onClick={() => scrollToSection('peliculas')}>Películas</li>
                            <li onClick={() => scrollToSection('milista')}>Mi lista</li>
                        </ul>
                    </div>

                    <div className="navegacion-der" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div className={`buscador ${mostrarBusqueda ? "activo" : ""}`}>
                            <img
                                src={lupa}
                                alt="Buscar"
                                onClick={() => setMostrarBusqueda(!mostrarBusqueda)}
                            />
                            <input
                                type="text"
                                placeholder="Títulos, gente, géneros"
                                value={busqueda}
                                onChange={handleSearch}
                            />
                        </div>
                        <div className="usuario">
                            <Link to="/perfil">
                                <img
                                    src={avatar}
                                    alt="Usuario"
                                    style={{ borderRadius: "4px", objectFit: "cover", width: "35px", height: "35px" }}
                                />
                            </Link>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Bottom nav fijo, solo visible en mobile (ver Nav.css) */}
            <nav className="bottom-nav">
                <button onClick={scrollToTop}>
                    <svg className="bottom-nav-icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 11.5 12 4l9 7.5" />
                        <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
                    </svg>
                    <span>Inicio</span>
                </button>
                <button onClick={() => scrollToSection('generos')}>
                    <svg className="bottom-nav-icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="8" height="8" rx="1" />
                        <rect x="13" y="3" width="8" height="8" rx="1" />
                        <rect x="3" y="13" width="8" height="8" rx="1" />
                        <rect x="13" y="13" width="8" height="8" rx="1" />
                    </svg>
                    <span>Géneros</span>
                </button>
                <button onClick={() => scrollToSection('series')}>
                    <svg className="bottom-nav-icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="6" width="18" height="12" rx="2" />
                        <path d="M8 21h8M12 18v3" />
                    </svg>
                    <span>Series</span>
                </button>
                <button onClick={() => scrollToSection('peliculas')}>
                    <svg className="bottom-nav-icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 9h18M8 5v4M16 5v4" />
                    </svg>
                    <span>Películas</span>
                </button>
                <button onClick={() => scrollToSection('milista')}>
                    <svg className="bottom-nav-icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    <span>Mi lista</span>
                </button>
            </nav>
        </>
    );
};

export default NavBar;