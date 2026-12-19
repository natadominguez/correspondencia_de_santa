import { NextResponse } from "next/server";
import type { Timestamp } from "@google-cloud/firestore";
import {
  COLECCION_CARTAS,
  getFirestoreDb,
  type CartaResumen,
} from "@/lib/firestore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getFirestoreDb();
    const snapshot = await db
      .collection(COLECCION_CARTAS)
      .orderBy("createdAt", "desc")
      .limit(20)
      .select(
        "nombre",
        "ciudad",
        "respuesta",
        "nivel_espiritu_navideño",
        "createdAt"
      )
      .get();

    const cartas: CartaResumen[] = snapshot.docs.map((doc) => {
      const data = doc.data() as {
        nombre?: unknown;
        ciudad?: unknown;
        respuesta?: unknown;
        nivel_espiritu_navideño?: unknown;
        createdAt?: Timestamp | Date | string;
      };

      let createdAt = "";
      if (data.createdAt && typeof (data.createdAt as Timestamp).toDate === "function") {
        createdAt = (data.createdAt as Timestamp).toDate().toISOString();
      } else if (data.createdAt instanceof Date) {
        createdAt = data.createdAt.toISOString();
      } else if (typeof data.createdAt === "string") {
        createdAt = data.createdAt;
      }

      const nivel =
        typeof data.nivel_espiritu_navideño === "number" &&
        Number.isFinite(data.nivel_espiritu_navideño)
          ? Math.min(10, Math.max(1, Math.round(data.nivel_espiritu_navideño)))
          : undefined;

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        ...(nivel !== undefined ? { nivel_espiritu_navideño: nivel } : {}),
        createdAt,
      };
    });

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (err) {
    console.error("Error al consultar cartas recientes en Firestore:", err);
    return NextResponse.json(
      { error: "No pudimos consultar las cartas recientes en este momento." },
      { status: 500 }
    );
  }
}
