import { FieldValue, Firestore } from "@google-cloud/firestore";

export const COLECCION_CARTAS = "cartas";

export interface CartaResumen {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  nivel_espiritu_navideño?: number;
  createdAt: string;
}

const globalForFirestore = globalThis as typeof globalThis & {
  __correspondenciaSantaFirestore?: Firestore;
};

/**
 * Devuelve una instancia reutilizable de Firestore usando
 * Application Default Credentials (ADC), solo en el servidor.
 */
export function getFirestoreDb(): Firestore {
  if (!globalForFirestore.__correspondenciaSantaFirestore) {
    globalForFirestore.__correspondenciaSantaFirestore = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-sm2e7g",
      databaseId: "default",
    });
  }
  return globalForFirestore.__correspondenciaSantaFirestore;
}

export { FieldValue };
