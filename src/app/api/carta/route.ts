import { GoogleGenAI, Type } from "@google/genai";
import { NextResponse, connection } from "next/server";
import { randomUUID } from "node:crypto";
import { MAX_CARTA_LENGTH, type CartaGuardada } from "@/lib/santa";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/cartas-store";
import {
  COLECCION_CARTAS,
  FieldValue,
  getFirestoreDb,
} from "@/lib/firestore";

const MODELO_SANTA = "gemini-3.8-flash";

const ai = new GoogleGenAI({
  vertexai: true,
  project: "gdp-event-sm2e7g",
  location: "global",
});

interface CuerpoCarta {
  nombre?: unknown;
  ciudad?: unknown;
  carta?: unknown;
}

export async function GET() {
  await connection();
  const cartas = obtenerCartasRecientes();
  return NextResponse.json(
    { cartas },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: Request) {
  let body: CuerpoCarta;
  try {
    body = (await request.json()) as CuerpoCarta;
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser JSON válido." },
      { status: 400 }
    );
  }

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const ciudad = typeof body.ciudad === "string" ? body.ciudad.trim() : "";
  const carta = typeof body.carta === "string" ? body.carta.trim() : "";

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`,
      },
      { status: 400 }
    );
  }

  try {
    const aiResponse = await ai.models.generateContent({
      model: MODELO_SANTA,
      contents: `Remitente: ${nombre}\nCiudad: ${ciudad}\nCarta para Santa:\n${carta}`,
      config: {
        systemInstruction:
          "Eres Santa Claus sarcástico pero buen onda, respondiendo cartas desde el Polo Norte. Evalúa el nivel de espíritu navideño de la carta del 1 al 10 (entero). Escribe además una carta de respuesta cálida, mágica y festiva en español (entre 2 y 3 párrafos cortos), dirigida personalmente al remitente usando su nombre y su ciudad, agradeciendo su carta, respondiendo con cariño a lo que escribió y mencionando naturalmente a los elfos, a Rodolfo o al trineo. Firma como Santa Claus.",
        temperature: 0.85,
        maxOutputTokens: 2048,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            respuesta: { type: Type.STRING },
            nivel_espiritu_navideno: { type: Type.INTEGER },
          },
          required: ["respuesta", "nivel_espiritu_navideno"],
        },
      },
    });

    const rawText = aiResponse.text?.trim();
    let respuesta = "";
    let nivelEspiritu = 8;

    if (rawText) {
      try {
        const parsed = JSON.parse(rawText) as {
          respuesta?: unknown;
          nivel_espiritu_navideno?: unknown;
        };
        if (typeof parsed.respuesta === "string") {
          respuesta = parsed.respuesta.trim();
        }
        if (typeof parsed.nivel_espiritu_navideno === "number" && Number.isFinite(parsed.nivel_espiritu_navideno)) {
          nivelEspiritu = Math.min(10, Math.max(1, Math.round(parsed.nivel_espiritu_navideno)));
        }
      } catch {
        respuesta = rawText;
      }
    }

    if (!respuesta) {
      return NextResponse.json(
        {
          error:
            "Santa no pudo escribir su respuesta en este momento. Inténtalo de nuevo.",
        },
        { status: 502 }
      );
    }

    let cartaId: string = randomUUID();
    try {
      const db = getFirestoreDb();
      const docRef = await db.collection(COLECCION_CARTAS).add({
        nombre,
        ciudad,
        carta,
        respuesta,
        nivel_espiritu_navideño: nivelEspiritu,
        createdAt: FieldValue.serverTimestamp(),
      });
      cartaId = docRef.id;
    } catch (firestoreErr) {
      console.error("Error al guardar la carta en Firestore:", firestoreErr);
    }

    const nuevaCarta: CartaGuardada = {
      id: cartaId,
      nombre,
      ciudad,
      carta,
      respuesta,
      creadaEn: new Date().toISOString(),
    };

    guardarCarta(nuevaCarta);

    return NextResponse.json(
      {
        respuesta,
        nivel_espiritu_navideño: nivelEspiritu,
        carta: nuevaCarta,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error al generar respuesta con Vertex AI:", err);
    return NextResponse.json(
      {
        error:
          "No pudimos conectar con el taller de Santa en este momento. Verifica la configuración de Vertex AI e inténtalo de nuevo.",
      },
      { status: 502 }
    );
  }
}
