# Polígono - Backend

API REST del catálogo de modelos 3D. Trabajo final de Metodologías y Desarrollo Web.

Hecha con Node, Express, TypeScript, MongoDB (Mongoose), Joi y JWT.

## Cómo correrlo

1. `npm install`
2. Copiar `.env.example` como `.env` y completar los valores
3. `npm run seed` para cargar datos de prueba (opcional)
4. `npm run dev`

## Rutas

| Método | Ruta | Sesión | Qué hace |
|---|---|---|---|
| POST | `/api/auth/register` | No | Registra un usuario |
| POST | `/api/auth/login` | No | Inicia sesión y devuelve el token |
| GET | `/api/assets` | No | Lista los modelos activos |
| GET | `/api/assets/all` | Sí | Lista todos los modelos |
| POST | `/api/assets` | Sí | Crea un modelo |
| PUT | `/api/assets/:id` | Sí | Modifica un modelo |
| PATCH | `/api/assets/:id/status` | Sí | Baja lógica o reactivación |
| DELETE | `/api/assets/:id` | Sí | Baja física |

Las rutas con sesión necesitan el header `Authorization: Bearer <token>`.
