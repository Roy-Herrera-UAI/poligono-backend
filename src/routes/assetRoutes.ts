import express from "express";
import {
  createAsset,
  deleteAsset,
  getActiveAssets,
  getAllAssets,
  getMyAssets,
  getUploadUrl,
  updateAsset,
} from "../controllers/assetController";
import { authMiddleware, requireAdmin, requireOwner } from "../middlewares/authMiddleware";
import { validate } from "../middlewares/validate";
import { validateId } from "../middlewares/validateId";
import { assetSchema, statusSchema, uploadSchema } from "../validations/assetValidation";

const router = express.Router();

router.get("/", getActiveAssets);

// Todo lo que sigue necesita sesión iniciada
router.use(authMiddleware);

router.get("/all", requireAdmin, getAllAssets);
router.get("/mine", getMyAssets);
router.post("/upload-url", validate(uploadSchema), getUploadUrl);
router.post("/", validate(assetSchema), createAsset);
router.put("/:id", validateId, requireOwner, validate(assetSchema), updateAsset);
router.patch("/:id/status", validateId, requireOwner, validate(statusSchema), updateAsset);
router.delete("/:id", validateId, requireOwner, deleteAsset);

export default router;
