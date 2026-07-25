process.env.NODE_ENV = 'test';

// Fixture fija para que los tests no dependan del .env del desarrollador ni de un servidor real.
if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = 'test_secret_solo_para_jest';
}
