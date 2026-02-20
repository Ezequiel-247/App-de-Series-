import React from "react";
import { Link } from "react-router-dom";
import { useHome } from "../hooks/useHome";
import "../style/Home.css";
import Footer from "./Footer";

const Home = () => {
    const { preguntaSeleccionada, preguntasFrecuentes, togglePregunta } = useHome();

    const renderizarPreguntasFrecuentes = () =>
        preguntasFrecuentes.map((preguntaFrecuente, indicePregunta) => {
        
        const idRespuesta = `faq-respuesta-${indicePregunta}`;
        const estaAbierta = preguntaSeleccionada === indicePregunta;

        return (
            <div key={indicePregunta} className="faq-item">
            {/* Botón de la pregunta */}

            <button
                className="faq-question"
                aria-expanded={estaAbierta}
                aria-controls={idRespuesta}
                onClick={() => togglePregunta(indicePregunta)}
            >
                {preguntaFrecuente.pregunta}
                <span>{estaAbierta ? "-" : "+"}</span>
            </button>

            {/* Mostrar la respuesta si está abierta */}
            {estaAbierta && (
                <p id={idRespuesta} className="faq-answer fade-in-answer">
                {preguntaFrecuente.respuesta}
                </p>
            )}
            </div>
        );
        });

    return (
        <div>
        {/* HERO */}
        <section className="hero">
            <div className="overlay">
            <h1>Películas y series ilimitadas y mucho más</h1>
            <h2>Disfruta donde quieras. Cancela cuando quieras.</h2>
            <p>
                ¿Quieres ver algo ya? Ingresa tu email para crear o reiniciar tu
                membresía.
            </p>
            <div className="email-form">
                <Link
                to="/register"
                className="btn btn-iniciar"
                aria-label="Comenzar registro"
                >
                Comenzar
                </Link>
            </div>
            </div>
        </section>

        {/* Detalles del proyecto */}
        <section className="faq">
            <h2>Detalles del proyecto</h2>
            <div className="faq-list">{renderizarPreguntasFrecuentes()}</div>
        </section>

        <Footer />
        </div>
    );
};

export default Home;
