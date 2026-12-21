import React from "react";
import "../style/Footer.css";
import githubIcon from "../Multimedia/github.svg";
import linkedinIcon from "../Multimedia/linkedin.svg";
import portfolioIcon from "../Multimedia/portfolio.svg";

const Footer = () => {
    return (
        <footer className="footer">
            {/* Izquierda */}
            <div className="footer-left">
                <p>
                    Desarrollado por: <strong>Eduardo Ezequiel Ortiz</strong> ®
                </p>
                <p className="footer-aviso">
                    Proyecto educativo sin fines comerciales. No afiliado a ninguna plataforma de streaming.
                </p>
            </div>

            {/* Derecha */}
            <div className="footer-right">
                <span>Mis redes:</span>
                <div className="social-icons">
                    <a href="https://portfolio-ezequiel-qzz0.onrender.com/" target="_blank" rel="noreferrer" title="Mi portfolio">
                        <img src={portfolioIcon} alt="Portfolio" />
                    </a>
                    <a href="https://github.com/Ezequiel-247" target="_blank" rel="noreferrer">
                        <img src={githubIcon} alt="GitHub" />
                    </a>
                    <a href="https://www.linkedin.com/in/eduardo-ezequiel-ortiz-7815a526b/" target="_blank" rel="noreferrer">
                        <img src={linkedinIcon} alt="LinkedIn" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
