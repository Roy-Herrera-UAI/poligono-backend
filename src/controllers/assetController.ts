import { Request, Response } from "express";
import { createUploadUrl, deleteFile, isStorageReady } from "../config/storage";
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

// Devuelve la URL a la que el navegador sube el archivo del modelo
export const getUploadUrl = async (req: Request, res: Response) => {
  if (!isStorageReady()) {
    res.status(503).json({ error: "Falta configurar el almacenamiento de archivos" });
    return;
  }

  res.json({ uploadUrl: await createUploadUrl(req.body.fileName) });
};

export const createAsset = async (req: Request, res: Response) => {
  // El dueño sale de la sesión, nunca del body
  const asset = await Asset.create({ ...req.body, owner: req.user?.id });
  res.status(201).json(asset);
};

// La usan tanto la edición como el cambio de estado (baja lógica)
export const updateAsset = async (req: Request, res: Response) => {
  const asset = await Asset.findById(req.params.id);

  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  const oldModelUrl = asset.modelUrl;
  asset.set(req.body);
  await asset.save();

  // Si se reemplazó el archivo, el anterior ya no se usa
  if (oldModelUrl && oldModelUrl !== asset.modelUrl) await deleteFile(oldModelUrl);

  res.json(asset);
};

// Baja física: lo borra de la base de datos junto con su archivo
export const deleteAsset = async (req: Request, res: Response) => {
  const asset = await Asset.findByIdAndDelete(req.params.id);

  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  if (asset.modelUrl) await deleteFile(asset.modelUrl);

  res.json({ message: "Modelo eliminado correctamente" });
};
