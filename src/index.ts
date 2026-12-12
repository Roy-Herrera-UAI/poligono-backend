import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API de Polígono funcionando" });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

export default app;
