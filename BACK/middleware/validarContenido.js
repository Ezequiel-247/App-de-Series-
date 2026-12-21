const { contenidoSchema, contenidoUpdateSchema } = require("./schemas/contenidoSchema");

const crearValidador = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body)
    if(error){
        return res.status(400).json({
            message: 'Datos inválidos',
            detalle: error.details[0].message
        })
    }
    next()
};

module.exports = {
    validarContenido: crearValidador(contenidoSchema),
    validarActualizacionContenido: crearValidador(contenidoUpdateSchema)
};
