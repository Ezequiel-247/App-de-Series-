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

// Primero la base y los datos iniciales, DESPUÉS se abre el puerto.
// Así ningún pedido (por ejemplo, el que despierta al servicio en Render) ve el catálogo vacío.
const iniciar = async () => {
    try {
        await db.sequelize.sync({ force: false });
        console.log("Base de datos sincronizada correctamente");

        await cargarDatosIniciales();
        console.log("Datos iniciales verificados.");
    } catch (error) {
        console.error("Error al preparar la base de datos:", error);
        process.exit(1); // Sin base no tiene sentido levantar la API: Render lo marca como fallido y reintenta
    }

    app.listen(PORT, () => {
        console.log(`Aplicación corriendo en el puerto: ${PORT}. La app está lista para interactuar.`);
    });
};

iniciar();
