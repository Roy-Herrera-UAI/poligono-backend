import { randomUUID } from "crypto";
import { del, issueSignedToken, presignUrl } from "@vercel/blob";

export const MAX_MODEL_SIZE = 100 * 1024 * 1024;

// Vercel carga una de estas variables al conectar el Blob store con el proyecto
export const isStorageReady = () => {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
};

// El navegador sube el archivo directo a esta URL, porque Vercel no acepta
// pedidos de más de 4,5 MB. Sirve para un solo archivo y vence a la hora
export const createUploadUrl = async (fileName: string, userId: string) => {
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
  const pathname = `modelos/${userId}/${randomUUID()}/${safeName}`;
  const limits = {
    maximumSizeInBytes: MAX_MODEL_SIZE,
    validUntil: Date.now() + 60 * 60 * 1000,
  };

  const token = await issueSignedToken({ pathname, operations: ["put"], ...limits });
  const { presignedUrl } = await presignUrl(token, {
    operation: "put",
    access: "public",
    pathname,
    ...limits,
  });

  return presignedUrl;
};

// Cada usuario tiene su carpeta. Sin este control alguien podría guardar la URL
// de un archivo ajeno y borrarlo al eliminar su propio modelo
export const isFileOfUser = (url: string, userId: string) => {
  return new URL(url).pathname.startsWith(`/modelos/${userId}/`);
};

// Si falla solo queda un archivo sin usar, por eso no se corta el pedido
export const deleteFile = async (url: string) => {
  try {
    await del(url);
  } catch (error) {
    console.error("No se pudo borrar el archivo", url, error);
  }
};
