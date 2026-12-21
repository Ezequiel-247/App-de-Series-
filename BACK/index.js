const app = require('./app');
const db = require('./db/models');
const seeders = [
    { modelo: 'Genero', seeder: require('./db/seeders/01-generos') },
    { modelo: 'Contenido', seeder: require('./db/seeders/02-contenido') },
    { modelo: 'Avatar', seeder: require('./db/seeders/03-avatares') },
];

const PORT = process.env.PORT || 3000

// La base SQLite no se versiona: se crea al arrancar. En Render el disco se borra en cada deploy,
// así que si una tabla de datos base está vacía, se carga su seeder (géneros antes que contenido por la FK).
const cargarDatosIniciales = async () => {
    const queryInterface = db.sequelize.getQueryInterface();

    for (const { modelo, seeder } of seeders) {
        const cantidad = await db[modelo].count();
        if (cantidad === 0) {
            console.log(`Tabla ${modelo} vacía: cargando datos iniciales...`);
            await seeder.up(queryInterface, db.Sequelize);
        }
    }
};

app.listen(PORT, async ()=>{
    console.log(`Aplicación corriendo en el puerto: ${PORT}`)

    try {
        await db.sequelize.sync({ force: false });
        console.log("Base de datos sincronizada correctamente");

        await cargarDatosIniciales();
        console.log("La app está lista para interactuar.");
    } catch (error) {
        console.error("Error al sincronizar la base de datos:", error);
    }
});
