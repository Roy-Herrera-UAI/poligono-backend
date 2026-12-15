import { Request, Response } from "express";
import { createUploadUrl, deleteFile, isFileOfUser, isStorageReady } from "../config/storage";
import Asset from "../models/assetModel";

// Pública: solo los modelos activos
export const getActiveAssets = async (req: Request, res: Response) => {
  const assets = await Asset.find({ active: true }).sort({ createdAt: -1 });
  res.json(assets);
};

// Los del usuario, incluso los dados de baja
export const getMyAssets = async (req: Request, res: Response) => {
  const assets = await Asset.find({ owner: req.user!.id }).sort({ createdAt: -1 });
  res.json(assets);
};

// Solo admin: todos, incluso los dados de baja
export const getAllAssets = async (req: Request, res: Response) => {
  const assets = await Asset.find().sort({ createdAt: -1 });
  res.json(assets);
};

// Devuelve la URL a la que el navegador sube el modelo o su captura
export const getUploadUrl = async (req: Request, res: Response) => {
  if (!isStorageReady()) {
    res.status(503).json({ error: "Falta configurar el almacenamiento de archivos" });
    return;
  }

  res.json({ uploadUrl: await createUploadUrl(req.body.fileName, req.user!.id) });
};

// Los archivos nuevos tienen que ser del usuario, los que ya estaban se pueden dejar
const hasForeignFiles = (req: Request, currentFiles: (string | null | undefined)[] = []) => {
  return [req.body.modelUrl, req.body.previewUrl].some(
    (url) => url && !currentFiles.includes(url) && !isFileOfUser(url, req.user!.id)
  );
};

export const createAsset = async (req: Request, res: Response) => {
  if (hasForeignFiles(req)) {
    res.status(400).json({ error: "El archivo del modelo no es válido" });
    return;
  }

  // El dueño sale de la sesión, nunca del body
  const asset = await Asset.create({ ...req.body, owner: req.user!.id });
  res.status(201).json(asset);
};

// La usan tanto la edición como el cambio de estado (baja lógica)
export const updateAsset = async (req: Request, res: Response) => {
  const asset = await Asset.findById(req.params.id);

  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  const oldFiles = [asset.modelUrl, asset.previewUrl];
  if (hasForeignFiles(req, oldFiles)) {
    res.status(400).json({ error: "El archivo del modelo no es válido" });
    return;
  }

  asset.set(req.body);
  await asset.save();

  // Los archivos que se reemplazaron ya no se usan
  for (const url of oldFiles) {
    if (url && url !== asset.modelUrl && url !== asset.previewUrl) await deleteFile(url);
  }

  res.json(asset);
};

// Baja física: lo borra de la base de datos junto con sus archivos
export const deleteAsset = async (req: Request, res: Response) => {
  const asset = await Asset.findByIdAndDelete(req.params.id);

  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  if (asset.modelUrl) await deleteFile(asset.modelUrl);
  if (asset.previewUrl) await deleteFile(asset.previewUrl);

  res.json({ message: "Modelo eliminado correctamente" });
};
