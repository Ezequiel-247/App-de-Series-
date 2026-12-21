const {Contenido} = require("../db/models");

const CONTENIDO_NO_ENCONTRADO = "Contenido no encontrado";

// 404 si el contenido no existe, 500 para cualquier otro error
const responderError = (res, error) => {
    const status = error.message === CONTENIDO_NO_ENCONTRADO ? 404 : 500;
    res.status(status).json({ error: error.message });
};

const crearContenido = async (req,res) => {
    try{
        const contenido = await Contenido.create(req.body)
        res.status(201).json(contenido)
    }catch(error){
        res.status(400).json({ error: error.message })
    };
};

const verContenidos = async (req,res)=>{
    try{
        const { tipo, esPopular } = req.query;
        const where = {};

        // Filtros dinámicos basados en la URL (ej: ?tipo=serie&esPopular=true)
        if (tipo) where.tipo = tipo;
        if (esPopular === 'true') where.esPopular = true;

        const contenidos = await Contenido.findAll({ where })
        res.json(contenidos)
    }catch(error){
        res.status(500).json({ error: error.message })
    };
};

const verContenido = async(req,res) =>{
    try{
        const id = req.params.id
        const contenido = await existeContenido(id)
        res.json(contenido)
    } catch(error){
        responderError(res, error);
    };
};

const eliminarContenido = async(req,res) => {
    try{
        const { id } = req.params
        const contenido = await existeContenido(id)
        await contenido.destroy()
        res.json({ mensaje: 'contenido eliminado' });
    } catch(error){
        responderError(res, error);
    };
};

const actualizarContenido = async (req, res) => {
    try {
        const { id } = req.params;
        const contenido = await existeContenido(id)
        await contenido.update(req.body);
        res.json(contenido);
    } catch (error) {
        responderError(res, error);
    }
};

const existeContenido = async (id) => {
    const contenido = await Contenido.findByPk(id, {
        include: ['episodios'] // Trae los episodios si es una serie
    });
    if (!contenido) throw new Error(CONTENIDO_NO_ENCONTRADO);
    return contenido;
};

module.exports= {
    crearContenido,
    verContenidos,
    verContenido,
    eliminarContenido,
    actualizarContenido
};