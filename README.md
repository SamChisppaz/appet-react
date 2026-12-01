# APPET

Aplicación web para gestionar jornadas municipales gratuitas de **vacunación** y **esterilización** de mascotas. Los ciudadanos registran a sus mascotas y solicitan participar en una jornada; los administradores crean las jornadas y aprueban o rechazan las solicitudes.

- Frontend: https://appet-frontend.vercel.app
- Backend (API): https://appet-backend.vercel.app (la raíz muestra `Cannot GET /`, es lo esperado)

## Funciones

**Ciudadano**
- Registro, inicio de sesión y recuperación de contraseña.
- Registro, edición y eliminación de sus mascotas.
- Consulta de jornadas disponibles por servicio (vacunación o esterilización).
- Solicitud de participación para una o varias mascotas y consulta de "Mis solicitudes".
- Edición del perfil (celular, dirección y contraseña).

**Administrador**
- Creación de jornadas.
- Consulta de solicitudes, con filtro por jornada y por estado.
- Aprobación o rechazo de solicitudes pendientes.

**Reglas principales**
- Una jornada se crea con al menos un mes de anticipación y solo se permite una por día.
- El ciudadano ve las jornadas que empiezan dentro de 7 días o más.
- Una mascota tiene una sola solicitud por jornada.
- Estados de una solicitud: `PENDIENTE`, `APROBADA` y `RECHAZADA`. Una solicitud resuelta no cambia.

## Tecnologías

| Parte | Tecnología |
| --- | --- |
| Frontend | React 19, Vite, Bootstrap 5 y Bootstrap Icons |
| Backend | Node.js, Express 5, Mongoose, bcryptjs y jsonwebtoken |
| Base de datos | MongoDB (Atlas) |
| Despliegue | Vercel (frontend y backend en proyectos separados) |

## Estructura

```
appet-react/
├── src/                  Frontend (componentes por rol: auth, ciudadano, admin, comunes, layout)
│   └── config.js         API_URL: dirección del backend
├── backend/              API REST
│   ├── routes/           users, mascotas, jornadas y solicitudes
│   ├── models/           esquemas de Mongoose
│   ├── middleware/       verificarToken y verificarAdministrador
│   ├── utils/            reglas de fechas
│   └── server.js
└── Documentacion/        Diagramas de APPET (archivos .drawio y sus imágenes)
```

## Requisitos

- Node.js LTS reciente (20 o superior)
- Una base de datos MongoDB (local o en MongoDB Atlas)

## Instalación y ejecución local

1. Clona el repositorio e instala las dependencias de las dos partes:

   ```bash
   git clone https://github.com/SamChisppaz/appet-react.git
   cd appet-react
   npm install
   cd backend && npm install && cd ..
   ```

2. Crea el archivo `backend/.env` (no se sube a GitHub):

   ```
   MONGO_URI=mongodb+srv://USUARIO:CONTRASENA@CLUSTER.mongodb.net/NOMBRE_DE_LA_BASE
   JWT_SECRET=una_clave_larga_y_aleatoria
   ```

3. Inicia el backend (puerto 8000):

   ```bash
   cd backend
   npm start
   ```

4. En otra terminal, inicia el frontend desde la raíz del proyecto:

   ```bash
   npm run dev
   ```

   Abre la dirección que muestra Vite (normalmente http://localhost:5173). Sin `VITE_API_URL`, el frontend usa `http://localhost:8000`.

## Variables de entorno

| Variable | Dónde | Descripción |
| --- | --- | --- |
| `MONGO_URI` | Backend | Dirección de conexión a MongoDB, con el nombre de la base |
| `JWT_SECRET` | Backend | Clave para firmar los tokens de sesión (duran 1 hora) |
| `VITE_API_URL` | Frontend (producción) | Dirección del backend, sin `/` al final. Si cambia, hay que volver a desplegar el frontend |

Las variables que empiezan por `VITE_` son visibles en el navegador: no guardes en ellas claves ni contraseñas.

## Primer administrador

No hay pantalla para crear administradores. Regístrate como ciudadano y, en MongoDB (por ejemplo, *Browse Collections* en Atlas), cambia el campo `rol` de ese usuario de `CIUDADANO` a `ADMINISTRADOR`.

## Despliegue

Se publican dos proyectos de Vercel desde este mismo repositorio:

| Proyecto | Carpeta raíz | Variables |
| --- | --- | --- |
| appet-frontend | raíz del repositorio (Vite) | `VITE_API_URL` |
| appet-backend | `backend` | `MONGO_URI`, `JWT_SECRET` |

En MongoDB Atlas se usa una base de producción separada (`appet_prod`), con un usuario que solo tiene permiso `readWrite` sobre esa base. Los pasos detallados están en el manual de instalación y despliegue (Apéndice I del SRS).

## Documentación y pruebas

- Diagramas en [`Documentacion/diagramas APPET`](Documentacion/diagramas%20APPET): casos de uso, clases, modelos conceptual y lógico, arquitectura, secuencia, actividad, estados y despliegue.
- La especificación de requisitos (SRS) incluye el Apéndice F con las pruebas: casos de la API con REST Client y pruebas de carga con Apache JMeter (hasta 20 usuarios virtuales, 0 % de errores).

## Limitaciones conocidas

- La recuperación de contraseña funciona en **modo de demostración**: el código se muestra en pantalla porque no hay un servidor de correo conectado.
- El backend acepta peticiones de cualquier origen (CORS abierto) y Atlas permite conexiones desde cualquier IP, porque Vercel no tiene una IP fija.
- La política de contraseña se valida en el frontend; el backend solo la exige al restablecer la contraseña.
- No hay límite de intentos de inicio de sesión.

Estas decisiones son adecuadas para una demostración académica; un entorno profesional las restringiría.
