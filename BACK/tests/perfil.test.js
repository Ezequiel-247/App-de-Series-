const request = require('supertest');
const app = require('../app');
const db = require('../db/models');

let token;
let usuarioId;
let avatarId;
let generoId;

beforeAll(async () => {
    await db.sequelize.sync({ force: true });

    const avatar = await db.Avatar.create({ nombre: 'Avatar Test', url: '/images/avatar1.png' });
    avatarId = avatar.id;

    const genero = await db.Genero.create({ nombre: 'Drama' });
    generoId = genero.id;

    const registro = await request(app)
        .post('/usuario')
        .send({ nombre: 'PerfilUser', email: 'perfiluser@test.com', contraseña: 'password123' });
    usuarioId = registro.body.id;

    const login = await request(app)
        .post('/usuario/login')
        .send({ identificador: 'perfiluser@test.com', contraseña: 'password123' });
    token = login.body.token;
});

afterAll(async () => {
    await db.sequelize.close();
});

describe('Perfiles y "Mi Lista" protegidos con JWT', () => {
    let perfilId;

    it('crea un perfil para el usuario', async () => {
        const res = await request(app)
            .post(`/usuario/${usuarioId}/perfiles`)
            .set('Authorization', `Bearer ${token}`)
            .send({ nombre_perfil: 'PerfilTest', avatarId });

        expect(res.status).toBe(201);
        perfilId = res.body.id;
    });

    it('GET /perfil/:id sin token responde 401', async () => {
        const res = await request(app).get(`/perfil/${perfilId}`);
        expect(res.status).toBe(401);
    });

    it('GET /perfil/:id con token responde 200 con los datos del perfil', async () => {
        const res = await request(app)
            .get(`/perfil/${perfilId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.nombre_perfil).toBe('PerfilTest');
    });

    it('POST /perfil/:id/lista sin token responde 401', async () => {
        const contenido = await db.Contenido.create({
            nombre: 'Peli Sin Token',
            tipo: 'pelicula',
            generoId
        });

        const res = await request(app)
            .post(`/perfil/${perfilId}/lista`)
            .send({ contenidoId: contenido.id });

        expect(res.status).toBe(401);
    });

    it('agrega y lista contenido en Mi Lista con token válido', async () => {
        const contenido = await db.Contenido.create({
            nombre: 'Peli Con Token',
            tipo: 'pelicula',
            generoId
        });

        const post = await request(app)
            .post(`/perfil/${perfilId}/lista`)
            .set('Authorization', `Bearer ${token}`)
            .send({ contenidoId: contenido.id });

        expect(post.status).toBe(200);

        const get = await request(app)
            .get(`/perfil/${perfilId}/lista`)
            .set('Authorization', `Bearer ${token}`);

        expect(get.status).toBe(200);
        expect(get.body.some((item) => item.id === contenido.id)).toBe(true);
    });

    it('token malformado responde 401 en vez de 500', async () => {
        const res = await request(app)
            .get(`/perfil/${perfilId}`)
            .set('Authorization', 'Bearer token.invalido.xxx');

        expect(res.status).toBe(401);
    });

    it('DELETE /perfil/:id sin token responde 401', async () => {
        const res = await request(app).delete(`/perfil/${perfilId}`);
        expect(res.status).toBe(401);
    });

    it('DELETE /perfil/:id con token elimina el perfil', async () => {
        const res = await request(app)
            .delete(`/perfil/${perfilId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);

        const verificacion = await request(app)
            .get(`/perfil/${perfilId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(verificacion.status).toBe(404);
    });
});
