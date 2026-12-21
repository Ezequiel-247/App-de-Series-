const request = require('supertest');
const app = require('../app');
const db = require('../db/models');

beforeAll(async () => {
    await db.sequelize.sync({ force: true });
});

afterAll(async () => {
    await db.sequelize.close();
});

describe('POST /usuario (registro)', () => {
    it('crea un usuario nuevo', async () => {
        const res = await request(app)
            .post('/usuario')
            .send({ nombre: 'Ana', email: 'ana@test.com', contraseña: 'password123' });

        expect(res.status).toBe(201);
        expect(res.body.email).toBe('ana@test.com');
        expect(res.body.contraseña).not.toBe('password123'); // se guarda hasheada
    });

    it('rechaza contraseña muy corta con 400', async () => {
        const res = await request(app)
            .post('/usuario')
            .send({ nombre: 'Ana', email: 'corta@test.com', contraseña: '1234567' }); // 7: una menos del mínimo

        expect(res.status).toBe(400);
    });

    it('rechaza contraseña de más de 20 caracteres con 400', async () => {
        const res = await request(app)
            .post('/usuario')
            .send({ nombre: 'Ana', email: 'larga@test.com', contraseña: 'a'.repeat(21) });

        expect(res.status).toBe(400);
    });

    it('rechaza email duplicado con 400', async () => {
        await request(app)
            .post('/usuario')
            .send({ nombre: 'Dup', email: 'dup@test.com', contraseña: 'password123' });

        const res = await request(app)
            .post('/usuario')
            .send({ nombre: 'Dup2', email: 'dup@test.com', contraseña: 'password123' });

        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/ya está registrado/i);
    });
});

describe('POST /usuario/login', () => {
    beforeAll(async () => {
        await request(app)
            .post('/usuario')
            .send({ nombre: 'Login', email: 'login@test.com', contraseña: 'password123' });
    });

    it('devuelve token con credenciales correctas', async () => {
        const res = await request(app)
            .post('/usuario/login')
            .send({ identificador: 'login@test.com', contraseña: 'password123' });

        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
        expect(res.body.usuario.contraseña).toBeUndefined();
    });

    it('rechaza contraseña incorrecta con 401', async () => {
        const res = await request(app)
            .post('/usuario/login')
            .send({ identificador: 'login@test.com', contraseña: 'incorrecta' });

        expect(res.status).toBe(401);
    });

    it('rechaza usuario inexistente con 401', async () => {
        const res = await request(app)
            .post('/usuario/login')
            .send({ identificador: 'noexiste@test.com', contraseña: 'password123' });

        expect(res.status).toBe(401);
    });
});

describe('DELETE /usuario/:id (protegido con JWT)', () => {
    it('rechaza la eliminación sin token con 401', async () => {
        const registro = await request(app)
            .post('/usuario')
            .send({ nombre: 'ParaBorrar', email: 'borrar@test.com', contraseña: 'password123' });

        const res = await request(app).delete(`/usuario/${registro.body.id}`);

        expect(res.status).toBe(401);
    });

    it('permite la eliminación con token válido del propio usuario', async () => {
        const registro = await request(app)
            .post('/usuario')
            .send({ nombre: 'ParaBorrar2', email: 'borrar2@test.com', contraseña: 'password123' });

        const login = await request(app)
            .post('/usuario/login')
            .send({ identificador: 'borrar2@test.com', contraseña: 'password123' });

        const res = await request(app)
            .delete(`/usuario/${registro.body.id}`)
            .set('Authorization', `Bearer ${login.body.token}`);

        expect(res.status).toBe(200);
    });
});
