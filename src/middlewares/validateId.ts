import { NextFunction, Request, Response } from "express";
import { isValidObjectId } from "mongoose";

export const validateId = (req: Request, res: Response, next: NextFunction) => {
  if (!isValidObjectId(req.params.id)) {
    res.status(400).json({ error: "El id no es válido" });
    return;
  }

  next();
};
