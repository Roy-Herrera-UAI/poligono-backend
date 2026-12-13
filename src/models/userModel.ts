import mongoose from "mongoose";

export const ROLES = ["user", "admin"] as const;
export type Role = (typeof ROLES)[number];

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false evita que el hash salga en las consultas por error
    password: { type: String, required: true, select: false },
    // Nadie se registra como admin, el rol se asigna con "npm run make-admin"
    role: { type: String, enum: ROLES, default: "user", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
