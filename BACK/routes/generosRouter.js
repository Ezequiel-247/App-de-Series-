const {Router} = require('express');
const validarGenero = require('../middleware/validarGenero');
const verifyToken = require('../middleware/auth');
const { esAdmin } = require('../middleware/autorizacion');
const router = Router();
const generoController = require('../controllers/generoController');

// Públicas
router.get('/', generoController.verGeneros);
router.get('/:id', generoController.verGenero);
router.get('/:id/peliculas', generoController.verContenidosPorGenero)

// Solo admin
router.post('/', verifyToken, esAdmin, validarGenero, generoController.crearGenero);
router.delete('/:id', verifyToken, esAdmin, generoController.eliminarGenero);

module.exports = router;
