import mongoose from "mongoose";

let connection: Promise<typeof mongoose> | null = null;

// En Vercel cada instancia atiende varios pedidos, por eso se reutiliza la conexión
export const connectDB = async () => {
  if (!connection) {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("Falta la variable MONGO_URI");
    connection = mongoose.connect(uri);
  }

  try {
    await connection;
  } catch (error) {
    // Si falla se limpia, así el próximo pedido vuelve a intentar
    connection = null;
    throw error;
  }
};
