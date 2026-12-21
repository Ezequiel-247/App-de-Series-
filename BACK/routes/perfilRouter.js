const express = require('express');
const router = express.Router();
const perfilController = require('../controllers/perfilController');
const verifyToken = require('../middleware/auth');
const { esDuenioDelPerfil } = require('../middleware/autorizacion');

// Todas las rutas exigen token y que el perfil pertenezca al usuario logueado

// Rutas de gestión de perfiles
router.get('/:id', verifyToken, esDuenioDelPerfil('id'), perfilController.verPerfil);
router.delete('/:id', verifyToken, esDuenioDelPerfil('id'), perfilController.eliminarPerfil);

// Rutas de "Mi Lista" (Favoritos)
router.post('/:perfilId/lista', verifyToken, esDuenioDelPerfil('perfilId'), perfilController.agregarContenidoLista);
router.delete('/:perfilId/lista/:contenidoId', verifyToken, esDuenioDelPerfil('perfilId'), perfilController.eliminarContenidoLista);
router.get('/:perfilId/lista', verifyToken, esDuenioDelPerfil('perfilId'), perfilController.verLista);

module.exports = router;
