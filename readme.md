# 🎬 CineVerse — Plataforma de streaming Full Stack

<p align="center">
  <a href="https://github.com/Ezequiel-247/App-de-Series-estilo-NETFLIX/actions/workflows/ci.yml">
    <img src="https://github.com/Ezequiel-247/App-de-Series-estilo-NETFLIX/actions/workflows/ci.yml/badge.svg" alt="CI">
  </a>
  <img src="https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/Node.js-Express_5-339933?logo=nodedotjs&logoColor=white" alt="Node + Express">
  <img src="https://img.shields.io/badge/SQLite-Sequelize-07405E?logo=sqlite&logoColor=white" alt="SQLite + Sequelize">
  <img src="https://img.shields.io/badge/tests-Jest_%2B_Vitest-C21325?logo=jest&logoColor=white" alt="Tests">
</p>

<p align="center">
  <strong><a href="https://cineverse-app-j44i.onrender.com">🔗 Ver demo en vivo</a></strong>
</p>

Aplicación web de catálogo de películas y series con cuentas de usuario, múltiples perfiles, "Mi Lista" y reproducción de tráilers. Desarrollada de punta a punta: **front en React** y **API REST propia en Node.js/Express** con autenticación JWT, roles y tests automatizados.

> ⚠️ **Proyecto educativo sin fines comerciales.** No está afiliado a ninguna plataforma de streaming. Los pósters y tráilers pertenecen a sus respectivos dueños y se usan solo con fines de demostración.

> 💤 La demo está en el plan gratuito de Render: si el servidor estuvo inactivo, la primera carga puede tardar alrededor de un minuto.

<!-- 🎥 VIDEO DEMO: arrastrá acá el video nuevo (GitHub genera el link al soltarlo en el editor web) -->

---

## 📸 Capturas

<p align="center">
  <img src="docs/capturas/inicio.png" width="100%" alt="Inicio con el contenido destacado">
  <br><em>Inicio: banner con el contenido destacado y explorar por género.</em>
</p>

| Bienvenida animada | Tráiler integrado | Búsqueda (mobile) |
| :---: | :---: | :---: |
| <img src="docs/capturas/bienvenida.png" width="100%" alt="Animación de bienvenida al perfil"> | <img src="docs/capturas/trailer.png" width="100%" alt="Tráiler reproduciéndose en un modal"> | <img src="docs/capturas/busqueda-mobile.png" width="80%" alt="Resultados de búsqueda en mobile"> |

<!-- Pendientes opcionales: login, selección de perfiles y un video corto (se arrastran al editor web de GitHub). -->

---

## ✨ Funcionalidades

### 🎬 Catálogo
- **Banner destacado** con póster, descripción, tráiler (YouTube embebido) y ficha de información.
- **Carruseles** de películas y series, con etiqueta **Top 10** por categoría.
- **Explorar por género** con tarjetas ilustradas.
- **Buscador** en tiempo real por título.
- **Mi Lista** por perfil (relación muchos a muchos).
- **Animación de bienvenida** personalizada con el avatar y nombre del perfil.

### 👤 Cuenta y perfiles
- Registro e inicio de sesión con **JWT**.
- **"Recordarme"** real: la sesión sobrevive al cierre del navegador (token de 7 días) o se borra al cerrar la pestaña (2 horas).
- Si el token vence, la app **cierra la sesión sola** y lo avisa en el login.
- Hasta **3 perfiles** por cuenta, con avatares a elección.

### 🔐 Seguridad (API)
- Contraseñas hasheadas con **bcrypt**; nunca se devuelven en las respuestas.
- **Autorización por dueño:** cada usuario solo puede ver y modificar sus propios perfiles y su "Mi Lista".
- **Roles:** solo un `admin` puede crear, editar o borrar contenido y géneros.
- Validación de datos con **Joi** y códigos HTTP consistentes (400, 401, 403, 404, 409).

### ♿ Calidad de interfaz
- Navegable con teclado (tarjetas con Tab + Enter, modales que se cierran con Esc).
- Diseño responsive con barra de navegación inferior en mobile.
- Carga diferida de imágenes y avisos visuales para cada acción.

---

## 🛠️ Tecnologías

| Área | Stack |
| :--- | :--- |
| **Frontend** | React 19 · React Router 7 · Vite 7 · CSS |
| **Backend** | Node.js · Express 5 · Sequelize · JWT · bcrypt · Joi |
| **Base de datos** | SQLite |
| **Testing** | Jest + Supertest (API) · Vitest + Testing Library (front) |
| **CI / Deploy** | GitHub Actions · Render |

---

## 🧱 Arquitectura

```mermaid
flowchart LR
    U[Navegador] --> F["Front React<br/>(Render Static Site)"]
    F -- "fetch + JWT" --> A["API Express<br/>(Render Web Service)"]
    A --> DB[(SQLite)]
    F -. "iframe" .-> Y[YouTube]
```

### Modelo de datos

```mermaid
erDiagram
    USUARIO ||--o{ PERFIL : tiene
    AVATAR ||--o{ PERFIL : "usado por"
    PERFIL }o--o{ CONTENIDO : "Mi Lista"
    GENERO ||--o{ CONTENIDO : clasifica
    CONTENIDO ||--o{ EPISODIO : "tiene (series)"

    USUARIO { int id string nombre string email string contraseña }
    PERFIL { int id string nombre_perfil int usuarioId int avatarId }
    AVATAR { int id string nombre string url }
    GENERO { int id string nombre }
    CONTENIDO { int id string nombre string tipo boolean esPopular date fecha_estreno string trailerUrl int generoId }
    EPISODIO { int id string titulo int numero_temporada int numero_episodio int contenidoId }
```

### Estructura del repositorio

```
├── BACK/                    API REST
│   ├── controllers/         Lógica de cada recurso
│   ├── routes/              Endpoints y qué middleware protege a cada uno
│   ├── middleware/          Auth (JWT), autorización (admin / dueño) y validaciones Joi
│   ├── db/                  Modelos, migraciones y seeders de Sequelize
│   └── tests/               Tests de la API (Jest + Supertest)
├── FRONT/App-de-Series/     Aplicación React
│   └── src/
│       ├── components/      Pantallas; components/inicio/ tiene las piezas del catálogo
│       ├── hooks/           Lógica de cada pantalla (useLogin, useInicio, ...)
│       ├── context/         Sesión del usuario
│       ├── js/              Cliente de API, sesión, utilidades puras
│       └── test/            Helpers de tests
└── .github/workflows/       CI
```

---

## 🔌 Endpoints principales

| Método | Ruta | Acceso |
| :--- | :--- | :--- |
| `POST` | `/usuario` | Público — registro |
| `POST` | `/usuario/login` | Público — devuelve el JWT (`recordarme: true` → 7 días) |
| `GET` / `POST` | `/usuario/:usuarioId/perfiles` | Dueño de la cuenta |
| `DELETE` | `/usuario/:id` | Dueño de la cuenta o admin |
| `GET` | `/usuario` | Admin |
| `GET` / `DELETE` | `/perfil/:id` | Dueño del perfil |
| `GET` / `POST` | `/perfil/:perfilId/lista` | Dueño del perfil |
| `DELETE` | `/perfil/:perfilId/lista/:contenidoId` | Dueño del perfil |
| `GET` | `/contenido` · `/contenido/:id` | Público (filtros: `?tipo=serie&esPopular=true`) |
| `POST` / `PUT` / `DELETE` | `/contenido[/:id]` | Admin |
| `GET` | `/genero` · `/genero/:id` · `/genero/:id/peliculas` | Público |
| `POST` / `DELETE` | `/genero[/:id]` | Admin |
| `GET` | `/api/avatars` | Público |

Las rutas protegidas esperan el header `Authorization: Bearer <token>`.

---

## 🚀 Cómo correrlo localmente

**Requisitos:** Node.js 20 o superior.

### 1. Backend

```bash
cd BACK
npm install
cp .env.example .env     # completá JWT_SECRET y, si querés, ADMIN_EMAILS
npm run dev              # http://localhost:3000
```

La base SQLite se crea sola en `BACK/src/datos/` y, si está vacía, **se cargan automáticamente** los géneros, avatares y el catálogo de ejemplo.

### 2. Frontend

```bash
cd FRONT/App-de-Series
npm install
cp .env.example .env     # VITE_API_URL=http://localhost:3000
npm run dev              # http://localhost:5173
```

### Variables de entorno

| Proyecto | Variable | Para qué sirve |
| :--- | :--- | :--- |
| Back | `JWT_SECRET` | Clave para firmar los tokens (obligatoria) |
| Back | `FRONTEND_URL` | Origen permitido por CORS |
| Back | `ADMIN_EMAILS` | Emails con rol admin, separados por coma |
| Back | `PORT` | Puerto del servidor (por defecto 3000) |
| Front | `VITE_API_URL` | URL de la API |

> Para ser admin, registrate con un email incluido en `ADMIN_EMAILS` e iniciá sesión.

---

## 🧪 Tests

```bash
cd BACK && npm test                 # API: auth, permisos por dueño y rol, validaciones, códigos HTTP
cd FRONT/App-de-Series && npm test  # Front: lógica del catálogo, sesión, cliente de API, rutas protegidas, login, componentes
```

Cada push y pull request a `main` corre en **GitHub Actions**: tests del back, y lint + tests + build del front.

---

## 💡 Decisiones técnicas

- **Rol admin por variable de entorno, no por columna en la base.** En el plan gratuito de Render el disco se borra en cada deploy, así que un admin guardado en la base se perdería. Con `ADMIN_EMAILS` el rol se calcula en el login y viaja dentro del JWT, sin consultas extra.
- **Autorización por dueño en middleware.** `esDuenioDelPerfil` y `esMismoUsuario` verifican que el recurso pertenezca al usuario del token antes de llegar al controlador: tener un token válido no alcanza para tocar datos ajenos.
- **Un único cliente HTTP en el front (`apiFetch`).** Centraliza la URL, el token, el parseo y los errores; un 401 en cualquier pantalla dispara el cierre de sesión en un solo lugar.
- **"Recordarme" con `localStorage` vs `sessionStorage`**, combinado con tokens de distinta duración, para que la opción tenga un efecto real.
- **Lógica pura separada de los componentes** (`js/catalogo.js`, `js/sesion.js`) para poder testearla sin renderizar nada.
- **Datos iniciales con seeders al arrancar**, en lugar de versionar el archivo de la base.

---

## 🗺️ Próximos pasos

- [ ] Página de detalle con temporadas y episodios (el modelo `Episodio` ya existe en la API).
- [ ] "Seguir viendo" con progreso guardado por perfil.
- [ ] Reproductor propio.
- [ ] Panel de administración para el catálogo.
- [ ] Documentación de la API con Swagger.

---

## 👤 Autor

**Eduardo Ezequiel Ortiz**

<a href="https://www.linkedin.com/in/eduardo-ezequiel-ortiz-7815a526b/"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="https://portfolio-ezequiel-qzz0.onrender.com/"><img src="https://img.shields.io/badge/Portfolio-111?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio"></a>
<a href="https://github.com/Ezequiel-247"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
