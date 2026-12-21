const request = require('supertest');

// El admin se define por variable de entorno: tiene que estar antes de cargar la app
process.env.ADMIN_EMAILS = 'admin@test.com';

const app = require('../app');
const db = require('../db/models');

let avatarId;
let generoId;
let contenidoId;
const cuentas = {};

const registrarYLoguear = async (nombre, email) => {
    const registro = await request(app)
        .post('/usuario')
        .send({ nombre, email, contraseña: 'password123' });

    const login = await request(app)
        .post('/usuario/login')
        .send({ identificador: email, contraseña: 'password123' });

    return { id: registro.body.id, token: login.body.token, registro, login };
};

const auth = (token) => ({ Authorization: `Bearer ${token}` });

beforeAll(async () => {
    await db.sequelize.sync({ force: true });

    const avatar = await db.Avatar.create({ nombre: 'Avatar', url: '/images/avatar1.png' });
    avatarId = avatar.id;
    const genero = await db.Genero.create({ nombre: 'Accion' });
    generoId = genero.id;
    const contenido = await db.Contenido.create({ nombre: 'Peli', tipo: 'pelicula', generoId });
    contenidoId = contenido.id;

    cuentas.ana = await registrarYLoguear('Ana', 'ana@test.com');
    cuentas.beto = await registrarYLoguear('Beto', 'beto@test.com');
    cuentas.admin = await registrarYLoguear('Admin', 'admin@test.com');
});

afterAll(async () => {
    await db.sequelize.close();
});

describe('Registro y login', () => {
    it('el registro no devuelve el hash de la contraseña', () => {
        expect(cuentas.ana.registro.status).toBe(201);
        expect(cuentas.ana.registro.body.contraseña).toBeUndefined();
    });

    it('el token dura 2h por defecto y 7 días con "recordarme"', async () => {
        const jwt = require('jsonwebtoken');
        const duracion = (token) => {
            const { iat, exp } = jwt.decode(token);
            return exp - iat;
        };

        const recordado = await request(app)
            .post('/usuario/login')
            .send({ identificador: 'ana@test.com', contraseña: 'password123', recordarme: true });

        expect(duracion(cuentas.ana.token)).toBe(2 * 60 * 60);
        expect(duracion(recordado.body.token)).toBe(7 * 24 * 60 * 60);
    });

    it('el login informa el rol del usuario', () => {
        expect(cuentas.ana.login.body.usuario.rol).toBe('usuario');
        expect(cuentas.admin.login.body.usuario.rol).toBe('admin');
    });
});

describe('Perfiles: cada usuario solo accede a los suyos', () => {
    let perfilDeAna;

    beforeAll(async () => {
        const res = await request(app)
            .post(`/usuario/${cuentas.ana.id}/perfiles`)
            .set(auth(cuentas.ana.token))
            .send({ nombre_perfil: 'Anita', avatarId });
        perfilDeAna = res.body.id;
    });

    it('listar perfiles sin token responde 401', async () => {
        const res = await request(app).get(`/usuario/${cuentas.ana.id}/perfiles`);
        expect(res.status).toBe(401);
    });

    it('listar perfiles de otro usuario responde 403', async () => {
        const res = await request(app)
            .get(`/usuario/${cuentas.ana.id}/perfiles`)
            .set(auth(cuentas.beto.token));
        expect(res.status).toBe(403);
    });

    it('crear un perfil en la cuenta de otro usuario responde 403', async () => {
        const res = await request(app)
            .post(`/usuario/${cuentas.ana.id}/perfiles`)
            .set(auth(cuentas.beto.token))
            .send({ nombre_perfil: 'Intruso', avatarId });
        expect(res.status).toBe(403);
    });

    it('ver, borrar o tocar Mi Lista de un perfil ajeno responde 403', async () => {
        const ver = await request(app).get(`/perfil/${perfilDeAna}`).set(auth(cuentas.beto.token));
        const lista = await request(app).get(`/perfil/${perfilDeAna}/lista`).set(auth(cuentas.beto.token));
        const agregar = await request(app)
            .post(`/perfil/${perfilDeAna}/lista`)
            .set(auth(cuentas.beto.token))
            .send({ contenidoId });
        const borrar = await request(app).delete(`/perfil/${perfilDeAna}`).set(auth(cuentas.beto.token));

        expect([ver.status, lista.status, agregar.status, borrar.status]).toEqual([403, 403, 403, 403]);
    });

    it('un perfil inexistente responde 404', async () => {
        const res = await request(app).get('/perfil/99999').set(auth(cuentas.ana.token));
        expect(res.status).toBe(404);
    });

    it('un nombre de perfil duplicado responde 409', async () => {
        const res = await request(app)
            .post(`/usuario/${cuentas.ana.id}/perfiles`)
            .set(auth(cuentas.ana.token))
            .send({ nombre_perfil: 'Anita', avatarId });
        expect(res.status).toBe(409);
    });
});

describe('Usuarios', () => {
    it('un usuario común no puede listar a todos los usuarios', async () => {
        const res = await request(app).get('/usuario').set(auth(cuentas.ana.token));
        expect(res.status).toBe(403);
    });

    it('un admin puede listar usuarios y no ve contraseñas', async () => {
        const res = await request(app).get('/usuario').set(auth(cuentas.admin.token));
        expect(res.status).toBe(200);
        expect(res.body.every((u) => u.contraseña === undefined)).toBe(true);
    });

    it('un usuario no puede eliminar a otro', async () => {
        const res = await request(app).delete(`/usuario/${cuentas.ana.id}`).set(auth(cuentas.beto.token));
        expect(res.status).toBe(403);
    });
});

describe('Catálogo: solo admin puede modificarlo', () => {
    const nuevo = () => ({ nombre: 'Nueva Peli', tipo: 'pelicula', generoId });

    it('el catálogo sigue siendo público', async () => {
        const res = await request(app).get('/contenido');
        expect(res.status).toBe(200);
    });

    it('un usuario común no puede crear, editar ni borrar contenido', async () => {
        const crear = await request(app).post('/contenido').set(auth(cuentas.ana.token)).send(nuevo());
        const editar = await request(app)
            .put(`/contenido/${contenidoId}`)
            .set(auth(cuentas.ana.token))
            .send({ nombre: 'Hackeada' });
        const borrar = await request(app).delete(`/contenido/${contenidoId}`).set(auth(cuentas.ana.token));

        expect([crear.status, editar.status, borrar.status]).toEqual([403, 403, 403]);
    });

    it('un admin puede crear y editar contenido', async () => {
        const crear = await request(app).post('/contenido').set(auth(cuentas.admin.token)).send(nuevo());
        expect(crear.status).toBe(201);

        const editar = await request(app)
            .put(`/contenido/${crear.body.id}`)
            .set(auth(cuentas.admin.token))
            .send({ esPopular: true });
        expect(editar.status).toBe(200);
        expect(editar.body.esPopular).toBe(true);
    });

    it('crear contenido con datos inválidos responde 400', async () => {
        const res = await request(app)
            .post('/contenido')
            .set(auth(cuentas.admin.token))
            .send({ nombre: 'X', tipo: 'documental' });
        expect(res.status).toBe(400);
    });

    it('editar o borrar contenido inexistente responde 404', async () => {
        const editar = await request(app)
            .put('/contenido/99999')
            .set(auth(cuentas.admin.token))
            .send({ nombre: 'No existe' });
        const borrar = await request(app).delete('/contenido/99999').set(auth(cuentas.admin.token));

        expect([editar.status, borrar.status]).toEqual([404, 404]);
    });

    it('géneros: sin token 401, usuario común 403, admin 201', async () => {
        const sinToken = await request(app).post('/genero').send({ nombre: 'Terror' });
        const comun = await request(app).post('/genero').set(auth(cuentas.ana.token)).send({ nombre: 'Terror' });
        const admin = await request(app).post('/genero').set(auth(cuentas.admin.token)).send({ nombre: 'Terror' });

        expect([sinToken.status, comun.status, admin.status]).toEqual([401, 403, 201]);
    });

    it('un género inexistente responde 404', async () => {
        const res = await request(app).get('/genero/99999');
        expect(res.status).toBe(404);
    });
});
