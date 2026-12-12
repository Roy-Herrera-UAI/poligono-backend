import { NextFunction, Request, Response } from "express";
import { JsonWebTokenError } from "jsonwebtoken";
import { verifyToken } from "../config/jwt";

// Espera el header "Authorization: Bearer <token>"
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const [type, token] = (req.headers.authorization ?? "").split(" ");

  if (type !== "Bearer" || !token) {
    res.status(401).json({ error: "Tenés que iniciar sesión" });
    return;
  }

  try {
    verifyToken(token);
  } catch (error) {
    // También entra acá cuando el token está vencido
    if (error instanceof JsonWebTokenError) {
      res.status(401).json({ error: "La sesión no es válida o expiró" });
      return;
    }
    throw error;
  }

  next();
};
