import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import User from "../models/userModel";
import { createToken } from "../config/jwt";

export const register = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    res.status(409).json({ error: "El usuario o el email ya están registrados" });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, password: hashedPassword });

  res.status(201).json({
    token: createToken(user.id),
    user: { id: user.id, username: user.username, email: user.email, role: user.role },
  });
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username }).select("+password");
  const validPassword = user && (await bcrypt.compare(password, user.password));

  // Mismo mensaje en los dos casos para no revelar qué usuarios existen
  if (!user || !validPassword) {
    res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    return;
  }

  res.json({
    token: createToken(user.id),
    user: { id: user.id, username: user.username, email: user.email, role: user.role },
  });
};
