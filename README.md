# Polígono - Backend

API REST del catálogo de modelos 3D. Trabajo final de Metodologías y Desarrollo Web.

Hecha con Node, Express, TypeScript, MongoDB (Mongoose), Joi y JWT.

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

## Archivos de los modelos

Los `.fbx` y `.glb` (hasta 100 MB) se guardan en Vercel Blob. Para configurarlo, en el proyecto del backend en Vercel: Storage, crear un Blob store **público** y conectarlo. Las credenciales se cargan solas. Para probarlo en local hay que agregar `BLOB_READ_WRITE_TOKEN` al `.env`.

El navegador sube el archivo directo al store y calcula los polígonos (en triángulos) leyendo el modelo. La imagen es opcional: si no hay, se usa una captura del modelo que también genera el navegador.

## Roles

Los usuarios se registran con rol `user` y manejan solo los modelos que subieron (los que los tienen como `owner`). El `admin` maneja todos. Para convertir a uno en admin:

```
npm run make-admin -- <usuario>
```
