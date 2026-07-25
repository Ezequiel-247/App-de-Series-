const express = require('express');
const router = express.Router();
const perfilController = require('../controllers/perfilController');
const verifyToken = require('../middleware/auth');

// Rutas de gestión de perfiles
router.get('/:id', verifyToken, perfilController.verPerfil);
router.delete('/:id', verifyToken, perfilController.eliminarPerfil);

// Rutas de "Mi Lista" (Favoritos)
router.post('/:perfilId/lista', verifyToken, perfilController.agregarContenidoLista);
router.delete('/:perfilId/lista/:contenidoId', verifyToken, perfilController.eliminarContenidoLista);
router.get('/:perfilId/lista', verifyToken, perfilController.verLista);

module.exports = router;