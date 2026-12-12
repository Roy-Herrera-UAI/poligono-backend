import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import { errorHandler, notFound } from "./middlewares/errorHandler";
import assetRoutes from "./routes/assetRoutes";
import authRoutes from "./routes/authRoutes";

dotenv.config({ quiet: true });

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API de Polígono funcionando" });
});

app.use("/api", async (req, res, next) => {
  await connectDB();
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/assets", assetRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

export default app;
