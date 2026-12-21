// Mensaje flotante breve (ej: "¡Agregado a Mi Lista!"). El hook se encarga de ocultarlo solo.
const Aviso = ({ texto, tipo = "exito" }) => {
    if (!texto) return null;

    return (
        <div className={`aviso aviso--${tipo}`} role={tipo === "error" ? "alert" : "status"}>
            {texto}
        </div>
    );
};

export default Aviso;
