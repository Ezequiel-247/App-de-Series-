require('dotenv').config();
const express = require("express");
const app = express();
app.set('trust proxy', 1); // Render/Heroku terminan TLS antes del server: sin esto, req.protocol siempre da "http"
const cors = require('cors');
const path = require('path');
const usuarioRoutes = require("./routes/usuarioRouter");
const perfilRoutes = require("./routes/perfilRouter");
const contenidoRoutes = require("./routes/contenidoRouter");
const generoRoutes = require("./routes/generosRouter");
const avatarRoutes = require('./routes/avatarsRouter');

// --- SWAGGER CONFIGURACIÓN ---
const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Netflix Clone API',
            version: '1.0.0',
            description: 'API para plataforma de streaming tipo Netflix',
        },
        servers: [
            {
                url: process.env.RENDER_EXTERNAL_URL || 'http://localhost:3000',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },
    apis: ['./routes/*.js'], // Busca anotaciones en todos los archivos de la carpeta routes
};

app.use(express.json())
// FRONTEND_URL admite una o varias URLs separadas por coma.
// Se normalizan para tolerar errores comunes al cargarlas en Render: sin "https://" o con "/" al final.
const normalizarOrigen = (url) => {
    const limpia = url.trim().replace(/\/+$/, '');
    return /^https?:\/\//.test(limpia) ? limpia : `https://${limpia}`;
};

const origenesPermitidos = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .filter((url) => url.trim())
    .map(normalizarOrigen);

const corsOptions = {
    origin: origenesPermitidos.length === 1 ? origenesPermitidos[0] : origenesPermitidos
};

app.use(cors(corsOptions));

app.use('/usuario', usuarioRoutes);
app.use('/perfil', perfilRoutes);
app.use('/contenido', contenidoRoutes);
app.use('/genero', generoRoutes);
app.use('/api/avatars', avatarRoutes);
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// --- RUTA DOCUMENTACIÓN ---
const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocs));

module.exports = app;
