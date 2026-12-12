import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db";
import Asset from "./models/assetModel";

dotenv.config({ quiet: true });

const image = (text: string) =>
  `https://placehold.co/800x600/3d3d3d/e8e8e8/png?text=${encodeURIComponent(text)}`;

const assets = [
  {
    name: "Casa de campo",
    description: "Casa de dos pisos con techo de tejas y paredes de revoque.",
    category: "Arquitectura",
    imageUrl: image("Casa de campo"),
    polygons: 18400,
  },
  {
    name: "Esqueleto humano",
    description: "Esqueleto completo, con las piezas separadas para poder animarlo.",
    category: "Personajes",
    imageUrl: image("Esqueleto humano"),
    polygons: 96200,
  },
  {
    name: "Patineta",
    description: "Patineta con ruedas y ejes modelados, lista para usar en un juego.",
    category: "Props",
    imageUrl: image("Patineta"),
    polygons: 5200,
  },
];

const seed = async () => {
  await connectDB();

  if ((await Asset.countDocuments()) > 0) {
    console.log("Ya hay modelos cargados, no se agregó nada");
  } else {
    await Asset.insertMany(assets);
    console.log(`Se cargaron ${assets.length} modelos`);
  }

  await mongoose.disconnect();
};

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
