import Joi from "joi";

export const registerSchema = Joi.object({
  username: Joi.string().trim().lowercase().alphanum().min(3).max(20).required().messages({
    "string.empty": "El usuario es obligatorio",
    "any.required": "El usuario es obligatorio",
    "string.alphanum": "El usuario solo puede tener letras y números",
    "string.min": "El usuario debe tener al menos 3 caracteres",
    "string.max": "El usuario no puede superar los 20 caracteres",
  }),
  email: Joi.string().trim().lowercase().email().required().messages({
    "string.empty": "El email es obligatorio",
    "any.required": "El email es obligatorio",
    "string.email": "El email no es válido",
  }),
  // bcrypt solo usa los primeros 72 bytes, por eso el máximo
  password: Joi.string().min(8).max(72, "utf8").required().messages({
    "string.empty": "La contraseña es obligatoria",
    "any.required": "La contraseña es obligatoria",
    "string.min": "La contraseña debe tener al menos 8 caracteres",
    "string.max": "La contraseña es demasiado larga",
  }),
});

export const loginSchema = Joi.object({
  username: Joi.string().trim().lowercase().required().messages({
    "string.empty": "El usuario es obligatorio",
    "any.required": "El usuario es obligatorio",
  }),
  password: Joi.string().required().messages({
    "string.empty": "La contraseña es obligatoria",
    "any.required": "La contraseña es obligatoria",
  }),
});
