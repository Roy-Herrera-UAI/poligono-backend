import jwt from "jsonwebtoken";

const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("Falta la variable JWT_SECRET");
  return secret;
};

export const createToken = (userId: string) => {
  return jwt.sign({ id: userId }, getSecret(), { expiresIn: "2h" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, getSecret()) as { id: string };
};
