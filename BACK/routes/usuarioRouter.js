const {Router} = require('express');
const validarUsuario = require('../middleware/validarUsuario');
const validarPerfil = require('../middleware/validarPerfil'); 
const verifyToken = require('../middleware/auth');
const { esAdmin, esMismoUsuario } = require('../middleware/autorizacion');
const router = Router();
const {verPerfiles ,crearPerfil} = require("../controllers/perfilController")
const usuarioController = require('../controllers/usuarioController');

// Públicas
router.post('/',validarUsuario, usuarioController.crearUsuario);
router.post('/login', usuarioController.loginUsuario);

// Solo admin: listado de todos los usuarios
router.get('/', verifyToken, esAdmin, usuarioController.verUsuarios);

// Solo el propio usuario (o un admin)
router.get('/:usuarioId/perfiles', verifyToken, esMismoUsuario('usuarioId'), verPerfiles);
router.post('/:usuarioId/perfiles', verifyToken, esMismoUsuario('usuarioId'), validarPerfil, crearPerfil);
router.delete('/:id', verifyToken, esMismoUsuario('id'), usuarioController.eliminarUsuario);

module.exports = router;
