import { useState } from "react";

export const useHome = () => {
    const [preguntaSeleccionada, setPreguntaSeleccionada] = useState(null);

    const preguntasFrecuentes = [
        {
            pregunta: "¿Qué es CineVerse?",
            respuesta:
                "Es un proyecto personal desarrollado en React con el objetivo de practicar frontend y simular la experiencia de una plataforma de streaming. No está afiliado a ninguna empresa ni servicio comercial. La aplicación consume una API propia que diseñé desde cero utilizando Node.js para el backend, con una base de datos SQLite modelada en JavaScript. Implementé rutas, controladores y endpoints REST que permiten manejar el catálogo de películas y series, usuarios y autenticación básica. De esta forma pude trabajar tanto en el diseño de la interfaz como en la integración con una API real construida por mí, aplicando conceptos de fullstack development.",
        },
        {
            pregunta: "¿Cuánto cuesta?",
            respuesta: "Nada. Este proyecto es solo de práctica. Es totalmente gratuito 😉.",
        },
        {
            pregunta: "¿Dónde puedo verlo?",
            respuesta: "Funciona en cualquier navegador moderno. Es una app web responsiva.",
        },
        {
            pregunta: "¿Puedo registrarme?",
            respuesta: "Sí, hay un formulario de login/registro simulado conectado a un backend (API).",
        },
    ];

    const togglePregunta = (index) => {
        setPreguntaSeleccionada(preguntaSeleccionada === index ? null : index);
    };

    return {
        preguntaSeleccionada,
        preguntasFrecuentes,
        togglePregunta
    };
};