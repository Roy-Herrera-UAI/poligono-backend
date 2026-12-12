import mongoose from "mongoose";

export const CATEGORIES = ["Personajes", "Armas", "Arquitectura", "Vehículos", "Props"];

const assetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: CATEGORIES },
    imageUrl: { type: String, required: true },
    polygons: { type: Number, required: true, min: 1 },
    // Baja lógica: si es false no aparece en la página pública
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
