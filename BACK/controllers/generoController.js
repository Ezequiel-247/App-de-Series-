const { Genero } = require("../db/models");

const GENERO_NO_ENCONTRADO = "Genero no encontrado";

// 404 si el género no existe, 500 para cualquier otro error
const responderError = (res, error) => {
    const status = error.message === GENERO_NO_ENCONTRADO ? 404 : 500;
    res.status(status).json({ error: error.message });
};

const crearGenero = async (req,res)=>{
    try{
        const genero = await Genero.create(req.body)
        res.status(201).json(genero)
    } catch(error){
        res.status(400).json({ error: error.message })
    };
};

const verGeneros = async (req,res) => {
    try{
        const generos = await Genero.findAll()
        res.json(generos)
    } catch(error){
        res.status(500).json({ error: error.message })
    };
};

const verGenero = async (req,res) => {
    try{
        const id = req.params.id
        const genero = await existeGenero(id)
        res.json(genero)
    } catch(error) {
        responderError(res, error)
    };
};

const eliminarGenero = async (req,res) => {
    try{
        const id = req.params.id
        const genero = await existeGenero(id)
        await genero.destroy()
        res.json({ mensaje: 'genero eliminado' });
    } catch(error){
        responderError(res, error)
    };
};

const verContenidosPorGenero = async(req,res) => {
    try{
        const id = req.params.id
        const genero = await existeGenero(id)
        const contenidos = await genero.getContenidos()
        res.json(contenidos)
    } catch(error){
        responderError(res, error)
    };
};

const existeGenero = async (id) => {
    const genero = await Genero.findByPk(id);
    if (!genero) throw new Error(GENERO_NO_ENCONTRADO);
    return genero;
};

module.exports = {
    crearGenero,
    verGeneros,
    verGenero,
    eliminarGenero,
    verContenidosPorGenero
};