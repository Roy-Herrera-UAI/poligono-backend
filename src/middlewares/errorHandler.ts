import { NextFunction, Request, Response } from "express";

export const notFound = (req: Request, res: Response) => {
  res.status(404).json({ error: "Ruta no encontrada" });
};

// Express 5 manda acá los errores de los controladores async
export const errorHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "El JSON enviado no es válido" });
    return;
  }

  // Índice único repetido, por ejemplo dos registros iguales al mismo tiempo
  if (error.code === 11000) {
    res.status(409).json({ error: "El usuario o el email ya están registrados" });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Error interno del servidor" });
};
