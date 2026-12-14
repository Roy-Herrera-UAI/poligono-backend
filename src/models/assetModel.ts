import mongoose from "mongoose";

export const CATEGORIES = ["Personajes", "Armas", "Arquitectura", "Vehículos", "Props"];

const assetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: CATEGORIES },
    imageUrl: { type: String, default: "" },
    // Archivo .fbx o .glb. No es obligatorio acá porque los modelos viejos no lo tienen
    modelUrl: { type: String },
    // Captura del modelo, se muestra cuando no hay imagen
    previewUrl: { type: String, default: "" },
    polygons: { type: Number, required: true, min: 1 },
    // Baja lógica: si es false no aparece en la página pública
    active: { type: Boolean, default: true },
    // Quién lo creó. No es obligatorio porque los modelos anteriores no lo tienen
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
