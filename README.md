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
| POST | `/api/assets/upload-url` | Admin | Devuelve la URL para subir el modelo o su captura |
| POST | `/api/assets` | Admin | Crea un modelo |
| PUT | `/api/assets/:id` | Admin | Modifica un modelo |
| PATCH | `/api/assets/:id/status` | Admin | Baja lógica o reactivación |
| DELETE | `/api/assets/:id` | Admin | Baja física |

Las rutas de admin necesitan el header `Authorization: Bearer <token>` de un usuario con rol `admin`.

## Archivos de los modelos

Los `.fbx` y `.glb` (hasta 100 MB) se guardan en Vercel Blob. Para configurarlo, en el proyecto del backend en Vercel: Storage, crear un Blob store **público** y conectarlo. Las credenciales se cargan solas. Para probarlo en local hay que agregar `BLOB_READ_WRITE_TOKEN` al `.env`.

El navegador sube el archivo directo al store y calcula los polígonos (en triángulos) leyendo el modelo. La imagen es opcional: si no hay, se usa una captura del modelo que también genera el navegador.

## Roles

Los usuarios se registran con rol `user`. Para convertir a uno en admin:

```
npm run make-admin -- <usuario>
```

Cada modelo guarda en `owner` el usuario que lo creó. Por ahora solo queda registrado, no cambia los permisos.
