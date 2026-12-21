const express = require('express');
const router = express.Router();
const contenidoController = require('../controllers/contenidoController');
const verifyToken = require('../middleware/auth');
const { esAdmin } = require('../middleware/autorizacion');
const { validarContenido, validarActualizacionContenido } = require('../middleware/validarContenido');

// Públicas: el catálogo se puede ver sin login
router.get('/', contenidoController.verContenidos); // Soporta filtros: ?tipo=serie&esPopular=true
router.get('/:id', contenidoController.verContenido);

// Solo admin: alta, edición y baja del catálogo
router.post('/', verifyToken, esAdmin, validarContenido, contenidoController.crearContenido);
router.put('/:id', verifyToken, esAdmin, validarActualizacionContenido, contenidoController.actualizarContenido);
router.delete('/:id', verifyToken, esAdmin, contenidoController.eliminarContenido);

module.exports = router;
