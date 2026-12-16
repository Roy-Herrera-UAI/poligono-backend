# Polígono - Backend

API REST del catálogo de modelos 3D. Trabajo final de Metodologías y Desarrollo Web.

Hecha con Node, Express, TypeScript, MongoDB (Mongoose), Joi y JWT. Para el almacenamiento de archivos 3D se utilizó Vercel Blob.

## Rutas

| Método | Ruta | Acceso | Qué hace |
|---|---|---|---|
| POST | `/api/auth/register` | Público | Registra un usuario |
| POST | `/api/auth/login` | Público | Inicia sesión y devuelve el token |
| GET | `/api/assets` | Público | Lista los modelos activos |
| GET | `/api/assets/all` | Admin | Lista todos los modelos |
| GET | `/api/assets/mine` | Usuario | Lista los modelos propios |
| POST | `/api/assets/upload-url` | Usuario | Devuelve la URL para subir el modelo o su captura |
| POST | `/api/assets` | Usuario | Crea un modelo |
| PUT | `/api/assets/:id` | Dueño o admin | Modifica un modelo |
| PATCH | `/api/assets/:id/status` | Dueño o admin | Baja lógica o reactivación |
| DELETE | `/api/assets/:id` | Dueño o admin | Baja física |

Menos las públicas, todas las rutas necesitan el header `Authorization: Bearer <token>`.

## Roles

Los usuarios se registran con rol `user` y manejan solo los modelos que subieron (los que los tienen como `owner`). El `admin` maneja todos. Para convertir a uno en admin:

```
npm run make-admin -- <usuario>
```

## Requisitos del trabajo final

| Pedido en la guía | Estado | Cómo se resolvió |
|---|---|---|
| Repositorio en GitHub, segmentado en commits | ✅ | Este repositorio. El del frontend es [poligono-frontend](https://github.com/Roy-Herrera-UAI/poligono-frontend) |
| Backend hosteado en la nube, con su propia URL | ✅ | Vercel: https://poligono-backend.vercel.app |
| Comunicación con el frontend por HTTP | ✅ | API REST en JSON, con CORS para el dominio del frontend (`src/index.ts`) |
| Base de datos en la nube | ✅ | MongoDB Atlas, con Mongoose (`src/config/db.ts`) |
| Datos para la ruta pública | ✅ | `GET /api/assets` devuelve los modelos activos |
| Login y registro de usuarios | ✅ | `/api/auth/login` y `/api/auth/register`, con contraseñas hasheadas con bcrypt |
| Autenticación con JWT | ✅ | Token de 2 horas, se controla en `src/middlewares/authMiddleware.ts` |
| CRUD: crear, leer y actualizar | ✅ | `POST`, `GET` y `PUT` en `/api/assets` |
| CRUD: baja lógica | ✅ | `PATCH /api/assets/:id/status` cambia el campo `active` |
| CRUD: baja física | ✅ | `DELETE /api/assets/:id` borra el modelo y sus archivos |
| El CRUD afecta los datos públicos | ✅ | Las dos partes usan la misma colección |
| Validaciones | ✅ | Joi en todos los pedidos con datos (`src/validations`) |
