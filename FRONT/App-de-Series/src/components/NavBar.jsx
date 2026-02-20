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
        menuAbierto,
        isGuest,
        isHidden,
        scrollToTop,
        scrollToSection,
        handleSearch,
        toggleMenu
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
        <div className={`nav-container ${scrolled ? "nav-black" : ""}`}>
            <nav className="menu">
                <div className="navegacion">
                    <button className="mobile-menu-toggle" onClick={toggleMenu}>
                        {menuAbierto ? "✕" : "☰"}
                    </button>
                    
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
                        <li onClick={() => scrollToSection('series')}>Series</li>
                        <li onClick={() => scrollToSection('peliculas')}>Películas</li>
                        <li onClick={() => scrollToSection('milista')}>Mi lista</li>
                        <li><Link to="/perfil" style={{ color: 'inherit', textDecoration: 'none' }}>Cambiar Perfil</Link></li>
                    </ul>

                    {/* Menú móvil (Sidebar) */}
                    <div className={`menu-overlay ${menuAbierto ? "active" : ""}`} onClick={toggleMenu}></div>
                    <ul className={`nav-links ${menuAbierto ? "active" : ""}`}>
                        <li onClick={scrollToTop}>Inicio</li>
                        <li onClick={() => scrollToSection('series')}>Series</li>
                        <li onClick={() => scrollToSection('peliculas')}>Películas</li>
                        <li onClick={() => scrollToSection('milista')}>Mi lista</li>
                        <li><Link to="/perfil" onClick={toggleMenu}>Cambiar Perfil</Link></li>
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
    );
};

export default NavBar;