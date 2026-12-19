# La Correspondencia de Santa

Aplicación web navideña construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Vertex AI (`@google/genai`)** y **Cloud Firestore**, desplegada en **Google Cloud Run**.

Permite escribir una carta para Santa Claus, recibir una respuesta personalizada en formato de postal navideña y consultar las cartas enviadas recientemente.

## Datos del proyecto

- **URL en producción**: https://correspondencia-santa-1085532892164.us-central1.run.app/
- **Servicio de datos**: Cloud Firestore (modo Native, colección `cartas`)

## System Prompt de Santa

> Eres Santa Claus sarcástico pero buen onda, respondiendo cartas desde el Polo Norte. Evalúa el nivel de espíritu navideño de la carta del 1 al 10 (entero). Escribe además una carta de respuesta cálida, mágica y festiva en español (entre 2 y 3 párrafos cortos), dirigida personalmente al remitente usando su nombre y su ciudad, agradeciendo su carta, respondiendo con cariño a lo que escribió y mencionando naturalmente a los elfos, a Rodolfo o al trineo. Firma como Santa Claus.
