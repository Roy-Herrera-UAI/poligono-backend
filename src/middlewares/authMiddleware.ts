import { NextFunction, Request, Response } from "express";
import { JsonWebTokenError } from "jsonwebtoken";
import { verifyToken } from "../config/jwt";
import Asset from "../models/assetModel";
import User, { Role } from "../models/userModel";

declare global {
  namespace Express {
    interface Request {
      // Lo completa authMiddleware
      user?: { id: string; role: Role };
    }
  }
}

// Espera el header "Authorization: Bearer <token>"
export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const [type, token] = (req.headers.authorization ?? "").split(" ");

  if (type !== "Bearer" || !token) {
    res.status(401).json({ error: "Tenés que iniciar sesión" });
    return;
  }

  let userId: string;
  try {
    userId = verifyToken(token).id;
  } catch (error) {
    // También entra acá cuando el token está vencido
    if (error instanceof JsonWebTokenError) {
      res.status(401).json({ error: "La sesión no es válida o expiró" });
      return;
    }
    throw error;
  }

  // El rol se lee de la base y no del token, así un cambio se aplica en el momento
  const user = await User.findById(userId);
  if (!user) {
    res.status(401).json({ error: "La sesión no es válida o expiró" });
    return;
  }

  req.user = { id: user.id, role: user.role };
  next();
};

// Los que siguen van siempre después de authMiddleware
export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    res.status(403).json({ error: "No tenés permiso para hacer esto" });
    return;
  }

  next();
};

// Cada usuario maneja solo sus modelos, el admin maneja todos
export const requireOwner = async (req: Request, res: Response, next: NextFunction) => {
  const asset = await Asset.findById(req.params.id);
  if (!asset) {
    res.status(404).json({ error: "Modelo no encontrado" });
    return;
  }

  if (req.user?.role !== "admin" && asset.owner?.toString() !== req.user?.id) {
    res.status(403).json({ error: "Solo podés modificar tus propios modelos" });
    return;
  }

  next();
};
