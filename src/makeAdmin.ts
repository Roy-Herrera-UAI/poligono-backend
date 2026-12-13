import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db";
import User from "./models/userModel";

dotenv.config({ quiet: true });

// Uso: npm run make-admin -- <usuario>
const makeAdmin = async () => {
  const username = process.argv[2]?.trim().toLowerCase();
  if (!username) throw new Error("Falta el usuario: npm run make-admin -- <usuario>");

  await connectDB();

  const user = await User.findOneAndUpdate({ username }, { role: "admin" });
  if (!user) throw new Error(`No existe el usuario "${username}"`);

  console.log(`"${username}" ahora es admin`);
  await mongoose.disconnect();
};

makeAdmin().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
