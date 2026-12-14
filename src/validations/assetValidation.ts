import Joi from "joi";
import { MAX_MODEL_SIZE } from "../config/storage";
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
  imageUrl: Joi.string().trim().uri({ scheme: ["http", "https"] }).allow("").default("").messages({
    "string.uri": "La imagen debe ser una URL válida",
    "string.uriCustomScheme": "La imagen debe ser una URL válida",
  }),
  // Solo archivos subidos a nuestro almacenamiento
  modelUrl: Joi.string()
    .pattern(/^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/modelos\/[\w./-]+\.(fbx|glb)$/i)
    .required()
    .messages({
      "string.empty": "El archivo del modelo es obligatorio",
      "any.required": "El archivo del modelo es obligatorio",
      "string.pattern.base": "El archivo del modelo no es válido",
    }),
  previewUrl: Joi.string()
    .pattern(/^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/modelos\/[\w./-]+\.png$/i)
    .allow("")
    .messages({ "string.pattern.base": "La captura del modelo no es válida" }),
  // Lo calcula el frontend a partir del archivo
  polygons: Joi.number().integer().min(1).max(100000000).required().messages({
    "any.required": "La cantidad de polígonos es obligatoria",
    "number.base": "Los polígonos deben ser un número",
    "number.integer": "Los polígonos deben ser un número entero",
    "number.min": "Debe tener al menos 1 polígono",
    "number.max": "La cantidad de polígonos es demasiado grande",
  }),
});

export const uploadSchema = Joi.object({
  fileName: Joi.string().max(200).pattern(/\.(fbx|glb|png)$/i).required().messages({
    "string.empty": "El nombre del archivo es obligatorio",
    "any.required": "El nombre del archivo es obligatorio",
    "string.max": "El nombre del archivo es demasiado largo",
    "string.pattern.base": "El archivo tiene que ser .fbx, .glb o .png",
  }),
  size: Joi.number().integer().min(1).max(MAX_MODEL_SIZE).required().messages({
    "any.required": "El tamaño del archivo es obligatorio",
    "number.base": "El tamaño del archivo no es válido",
    "number.min": "El archivo está vacío",
    "number.max": "El archivo no puede superar los 100 MB",
  }),
});

export const statusSchema = Joi.object({
  active: Joi.boolean().required().messages({
    "any.required": "El estado es obligatorio",
    "boolean.base": "El estado debe ser verdadero o falso",
  }),
});
