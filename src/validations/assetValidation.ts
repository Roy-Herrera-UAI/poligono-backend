import Joi from "joi";
import { CATEGORIES } from "../models/assetModel";

export const assetSchema = Joi.object({
  name: Joi.string().trim().min(3).max(60).required().messages({
    "string.empty": "El nombre es obligatorio",
    "any.required": "El nombre es obligatorio",
    "string.min": "El nombre debe tener al menos 3 caracteres",
    "string.max": "El nombre no puede superar los 60 caracteres",
  }),
  description: Joi.string().trim().min(10).max(300).required().messages({
    "string.empty": "La descripción es obligatoria",
    "any.required": "La descripción es obligatoria",
    "string.min": "La descripción debe tener al menos 10 caracteres",
    "string.max": "La descripción no puede superar los 300 caracteres",
  }),
  category: Joi.string().valid(...CATEGORIES).required().messages({
    "any.only": "La categoría no es válida",
    "any.required": "La categoría es obligatoria",
  }),
  imageUrl: Joi.string().trim().uri({ scheme: ["http", "https"] }).required().messages({
    "string.empty": "La imagen es obligatoria",
    "any.required": "La imagen es obligatoria",
    "string.uri": "La imagen debe ser una URL válida",
    "string.uriCustomScheme": "La imagen debe ser una URL válida",
  }),
  polygons: Joi.number().integer().min(1).max(100000000).required().messages({
    "any.required": "La cantidad de polígonos es obligatoria",
    "number.base": "Los polígonos deben ser un número",
    "number.integer": "Los polígonos deben ser un número entero",
    "number.min": "Debe tener al menos 1 polígono",
    "number.max": "La cantidad de polígonos es demasiado grande",
  }),
});

export const statusSchema = Joi.object({
  active: Joi.boolean().required().messages({
    "any.required": "El estado es obligatorio",
    "boolean.base": "El estado debe ser verdadero o falso",
  }),
});
