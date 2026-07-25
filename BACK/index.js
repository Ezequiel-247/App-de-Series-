const app = require('./app');
const db = require('./db/models');
const contenidoSeeder = require('./db/seeders/02-contenido'); // Importamos datos para el portfolio

const PORT = process.env.PORT || 3000

app.listen(PORT, async ()=>{
    console.log(`Aplicación corriendo en el puerto: ${PORT}`)

    try {
        // Usamos force: false para intentar mantener datos, pero si Render reinicia, se recrean las tablas.
        await db.sequelize.sync({ force: false });
        console.log("Base de datos sincronizada correctamente");

        // --- LÓGICA PORTFOLIO: AUTO-CARGA DE DATOS ---
        // Si la base de datos está vacía (tras un reinicio de Render), cargamos el contenido automáticamente.
        const cantidadContenidos = await db.Contenido.count();
        if (cantidadContenidos === 0) {
            console.log("Base de datos vacía. Cargando películas y series para el Portfolio...");
            const queryInterface = db.sequelize.getQueryInterface();
            await contenidoSeeder.up(queryInterface, db.Sequelize);
            console.log("¡Datos cargados! La app está lista para interactuar.");
        }
    } catch (error) {
        console.error("Error al sincronizar la base de datos:", error);
    }
});
