const { Usuario } = require("../db/models");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const jwt = require('jsonwebtoken');
const { obtenerRol } = require("../utils/roles");

const crearUsuario = async (req, res) => {
    try{
        const { nombre, email, contraseña } = req.body;

        const usuarioExistente = await Usuario.findOne({ where: { email } });
        if (usuarioExistente) {
            return res.status(400).json({ error: "El email ya está registrado" });
        }

        const hashedPassword = await bcrypt.hash(contraseña, 10); // 10 salt rounds
        const usuario = await Usuario.create({
            nombre,
            email,
            contraseña: hashedPassword
        });
        // Nunca devolver el hash de la contraseña
        const usuarioSinPassword = usuario.toJSON();
        delete usuarioSinPassword.contraseña;
        res.status(201).json(usuarioSinPassword);
    } catch(error) {
        res.status(400).json({ error: error.message });
    };
};

const verUsuarios = async (req, res) =>{
    try{
        const usuarios = await Usuario.findAll({
            attributes: { exclude: ['contraseña'] }
        })
        res.json(usuarios)
    } catch(error){
        res.status(500).json({ error: error.message })
    };
};

const eliminarUsuario = async (req,res) => {
    try{
        const { id } = req.params
        const usuario = await existeUsuario(id)
        await usuario.destroy()
        res.json({ message:'usuario eliminado'})
    } catch(error){
        if (siElUsuarioNoExiste(error)){
            res.status(404).json({ error: error.message })
        } else {
            res.status(500).json({ error: error.message })
        }
    }
};

const existeUsuario = async (id) =>{
    const usuario = await Usuario.findByPk(id)
    if(!usuario) {
        throw new Error("Usuario no encontrado")
    }
    return usuario
};

const siElUsuarioNoExiste = (error)=> {
    return error.message === "Usuario no encontrado"
}

const loginUsuario = async (req, res) => {
    try {
        const { identificador, contraseña, recordarme } = req.body; // identificador puede ser email o nombre
        const usuario = await Usuario.findOne({ 
            where: {
                [Op.or]: [
                    { email: identificador },
                    { nombre: identificador }
                ]
            }
        });

        if (!usuario) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        const contraseñaValida = await bcrypt.compare(contraseña, usuario.contraseña);
        if (!contraseñaValida) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        const rol = obtenerRol(usuario.email);
        const usuarioSinPassword = { ...usuario.toJSON(), rol };
        delete usuarioSinPassword.contraseña;

        // Generar Token (el rol viaja en el token para que los middlewares no consulten la base)
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, rol },
            process.env.JWT_SECRET,
            { expiresIn: recordarme === true ? '7d' : '2h' } // "Recordarme" extiende la sesión
        );

        res.header('Authorization', token).json({ message: "Login exitoso", usuario: usuarioSinPassword, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
    crearUsuario,
    verUsuarios,
    eliminarUsuario,
    existeUsuario,
    loginUsuario
};