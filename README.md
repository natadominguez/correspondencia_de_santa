# La Correspondencia de Santa

Aplicación web navideña construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Vertex AI (`@google/genai`)** y **Cloud Firestore**, desplegada en **Google Cloud Run**.

## Datos del proyecto

- **URL en producción**: https://correspondencia-santa-1085532892164.us-central1.run.app/
- **Servicio de datos**: Cloud Firestore (modo Native, base `default`, colección `cartas`)
- **Modelo de IA**: `gemini-3.8-flash` (Vertex AI, `location: "global"`)

## System Prompt

Configurado como `systemInstruction` en [`src/app/api/carta/route.ts`](src/app/api/carta/route.ts):

> Eres Santa Claus sarcástico pero buen onda, respondiendo cartas desde el Polo Norte. Evalúa el nivel de espíritu navideño de la carta del 1 al 10 (entero). Escribe además una carta de respuesta cálida, mágica y festiva en español (entre 2 y 3 párrafos cortos), dirigida personalmente al remitente usando su nombre y su ciudad, agradeciendo su carta, respondiendo con cariño a lo que escribió y mencionando naturalmente a los elfos, a Rodolfo o al trineo. Firma como Santa Claus.

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación quedará disponible en `http://localhost:3000` (requiere Application Default Credentials activas con `gcloud auth application-default login` para Vertex AI y Firestore).

## Despliegue en Google Cloud Run

```bash
gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated --update-env-vars GOOGLE_CLOUD_PROJECT=gdp-event-sm2e7g
```
