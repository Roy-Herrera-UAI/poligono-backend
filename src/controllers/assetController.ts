import { Request, Response } from "express";
import Asset from "../models/assetModel";

// Pública: solo los modelos activos
export const getActiveAssets = async (req: Request, res: Response) => {
  const assets = await Asset.find({ active: true }).sort({ createdAt: -1 });
  res.json(assets);
};

// Solo admin: todos, incluso los dados de baja
export const getAllAssets = async (req: Request, res: Response) => {
  const assets = await Asset.find().sort({ createdAt: -1 });
  res.json(assets);
};

export const createAsset = async (req: Request, res: Response) => {
  // El dueño sale de la sesión, nunca del body
  const asset = await Asset.create({ ...req.body, owner: req.user?.id });
  res.status(201).json(asset);
};

// La usan tanto la edición como el cambio de estado (baja lógica)
export const updateAsset = async (req: Request, res: Response) => {
  const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });

  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  res.json(asset);
};

// Baja física: lo borra de la base de datos
export const deleteAsset = async (req: Request, res: Response) => {
  const asset = await Asset.findByIdAndDelete(req.params.id);

  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  res.json({ message: "Modelo eliminado correctamente" });
};
