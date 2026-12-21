const request = require('supertest');

// FRONTEND_URL cargada "mal" a propósito: sin https, con barra final y dos URLs
process.env.FRONTEND_URL = 'cineverse.onrender.com/, http://localhost:5173';

const app = require('../app');
const db = require('../db/models');

beforeAll(() => db.sequelize.sync({ force: true }));
afterAll(() => db.sequelize.close());

describe('CORS', () => {
    it('normaliza FRONTEND_URL (agrega https y saca la barra final)', async () => {
        const res = await request(app).get('/genero').set('Origin', 'https://cineverse.onrender.com');
        expect(res.headers['access-control-allow-origin']).toBe('https://cineverse.onrender.com');
    });

    it('acepta varias URLs separadas por coma', async () => {
        const res = await request(app).get('/genero').set('Origin', 'http://localhost:5173');
        expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    });

    it('no habilita orígenes que no están en la lista', async () => {
        const res = await request(app).get('/genero').set('Origin', 'https://sitio-ajeno.com');
        expect(res.headers['access-control-allow-origin']).toBeUndefined();
    });
});
