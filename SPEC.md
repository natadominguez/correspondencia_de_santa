# Especificación del Proyecto: La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña en la que las personas pueden escribir una carta dirigida a Santa Claus indicando su nombre, ciudad y mensaje, recibir una respuesta inmediata en formato de postal navideña desde el Polo Norte y consultar las cartas enviadas recientemente.

El proyecto está preparado desde su base para ejecutarse en contenedores y desplegarse en **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework**: Next.js `16.5.1` (App Router, Turbopack, salida `standalone`)
- **Biblioteca UI**: React `19.3.1`
- **Lenguaje**: TypeScript (`^5`)
- **Estilos**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Calidad de código**: ESLint (`^10`) con `eslint-config-next`
- **Runtime / Contenedor**: Node.js `22-alpine` (Dockerfile multi-etapa para Cloud Run en `0.0.0.0:8080`)

---

## 3. Funcionalidades

### Formulario de carta (Panel izquierdo)
- Tres campos obligatorios: **Tu nombre**, **Tu ciudad** y **Tu carta para Santa**.
- Validación en cliente y servidor para evitar campos vacíos y limitar el mensaje a **500 caracteres** (`MAX_CARTA_LENGTH = 500`) con contador en tiempo real.
- **Chips de sugerencias rápidas** que rellenan la carta con mensajes navideños prediseñados (*Deseos en familia*, *Un regalo especial*, *Saludo a Rodolfo y los elfos*, *Paz y amistad*).
- Botón **Enviar carta al Polo Norte** con manejo de errores y bloqueo durante el envío.

### Postal de Santa (Panel derecho — pestaña "Postal de Santa")
- Al enviar el formulario, muestra el estado de carga `"Los elfos están entregando tu carta..."`.
- Una vez recibida la respuesta desde `POST /api/carta`, la presenta en formato de **postal navideña** con bordes de correo aéreo, sello del Polo Norte, destinatario (`nombre` y `ciudad`), el mensaje cálido de Santa y una cita del mensaje original enviado.

### Cartas recientes (Panel derecho — pestaña "Cartas recientes")
- Consulta `GET /api/carta` al cargar la aplicación, al cambiar a la pestaña y después de cada nuevo envío.
- Lista las cartas almacenadas en orden cronológico inverso (más recientes primero), mostrando remitente, ciudad, fecha/hora, extracto del mensaje y un botón (`Ver postal de Santa →`) para abrir su postal correspondiente.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts      # Endpoints GET (listar recientes) y POST (validar, responder y guardar)
│   │   ├── favicon.ico
│   │   ├── globals.css           # Estilos base, tema cálido y borde .airmail-stripe
│   │   ├── layout.tsx            # Layout raíz en español (lang="es") y metadatos
│   │   └── page.tsx              # Interfaz principal de dos paneles y buzón navideño
│   └── lib/
│       ├── cartas-store.ts       # Almacenamiento en memoria del servidor (máximo 50 cartas)
│       └── santa.ts              # Constantes, tipos y función generarRespuesta({ nombre, ciudad, carta })
├── public/                       # Recursos estáticos
├── .dockerignore                 # Exclusiones para Docker (node_modules, .next, .git, .env*)
├── .gcloudignore                 # Exclusiones para gcloud (node_modules, .next, .git, .env*)
├── .gitignore                    # Exclusiones estándar de Next.js y .env*
├── Dockerfile                    # Imagen multi-etapa para producción en 0.0.0.0:8080
├── eslint.config.mjs             # Configuración de ESLint
├── next.config.ts                # Configuración de Next.js con output: "standalone"
├── package.json                  # Dependencias y scripts (dev, build, start, lint)
├── SPEC.md                       # Documentación de especificación del proyecto
└── tsconfig.json                 # Configuración de TypeScript
```

---

## 5. Cómo correr en local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   La aplicación quedará disponible en `http://localhost:3000`.

3. **Verificar lint y compilación de producción**:
   ```bash
   npm run lint
   npm run build
   ```

4. **Probar el servidor standalone en modo producción** (igual que en Cloud Run):
   ```bash
   PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
   ```
   *(En Windows PowerShell: `$env:PORT='8080'; $env:HOSTNAME='0.0.0.0'; node .next/standalone/server.js`)*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa que expone el puerto `8080` en `0.0.0.0` y los archivos `.dockerignore` y `.gcloudignore`.

Con [Google Cloud CLI (`gcloud`)](https://cloud.google.com/sdk/docs/install) autenticado y un proyecto configurado:

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

Si prefieres construir y subir la imagen manualmente con Cloud Build / Artifact Registry:

```bash
gcloud builds submit --tag gcr.io/TU_PROJECT_ID/correspondencia-santa
gcloud run deploy correspondencia-santa \
  --image gcr.io/TU_PROJECT_ID/correspondencia-santa \
  --region us-central1 \
  --allow-unauthenticated
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora**: `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` selecciona de forma determinística entre 4 plantillas festivas en español que personalizan el saludo con `nombre` y `ciudad`, agradecen la carta y mencionan a los elfos, Rodolfo y el trineo. Se definió como función `async` desacoplada para facilitar su reemplazo futuro.
- **Almacenamiento en memoria del servidor**: `src/lib/cartas-store.ts` guarda hasta 50 cartas recientes en `globalThis` para mantener la simplicidad sin requerir base de datos externa en esta primera etapa. En Cloud Run, esto implica que las cartas son efímeras por instancia y se reinician al escalar o reiniciar contenedores.
- **Tipografías del sistema**: se utilizan pilas tipográficas locales (`system-ui` y `Georgia`) en `src/app/globals.css` en lugar de `next/font/google`, garantizando compilaciones reproducibles sin depender de acceso a `fonts.googleapis.com` durante el `next build` en entornos aislados o Docker.
- **Endpoints dinámicos con Next.js 16**: `GET /api/carta` utiliza `await connection()` y `Cache-Control: no-store` para devolver siempre el estado actualizado del buzón en memoria.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda**: reemplazar la lógica de plantillas dentro de `generarRespuesta` en `src/lib/santa.ts` por una llamada a un modelo generativo (por ejemplo, Gemini a través de Vertex AI o Gemini API), manteniendo el contrato actual y añadiendo manejo de variables de entorno seguras en Cloud Run.
- **Guardar las cartas de forma permanente**: sustituir el almacenamiento en memoria (`src/lib/cartas-store.ts`) por una base de datos persistente (como Cloud Firestore o Cloud SQL / PostgreSQL) para conservar el historial entre reinicios y múltiples instancias de Cloud Run.
- **Moderación y control de abuso**: agregar validación de contenido y limitación de tasa (*rate limiting*) antes de abrir el envío con IA al público.
