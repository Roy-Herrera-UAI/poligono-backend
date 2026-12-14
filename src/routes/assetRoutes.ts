import express from "express";
import {
  createAsset,
  deleteAsset,
  getActiveAssets,
  getAllAssets,
  getUploadUrl,
  updateAsset,
} from "../controllers/assetController";
import { authMiddleware, requireAdmin } from "../middlewares/authMiddleware";
import { validate } from "../middlewares/validate";
import { validateId } from "../middlewares/validateId";
import { assetSchema, statusSchema, uploadSchema } from "../validations/assetValidation";

const router = express.Router();

router.get("/", getActiveAssets);

// Todo lo que sigue necesita sesión iniciada y rol admin
router.use(authMiddleware, requireAdmin);

router.get("/all", getAllAssets);
router.post("/upload-url", validate(uploadSchema), getUploadUrl);
router.post("/", validate(assetSchema), createAsset);
router.put("/:id", validateId, validate(assetSchema), updateAsset);
router.patch("/:id/status", validateId, validate(statusSchema), updateAsset);
router.delete("/:id", validateId, deleteAsset);

export default router;
