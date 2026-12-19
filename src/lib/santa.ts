export const MAX_CARTA_LENGTH = 500;

export interface DatosCarta {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaGuardada extends DatosCarta {
  id: string;
  respuesta: string;
  creadaEn: string;
}

type PlantillaRespuesta = (datos: DatosCarta) => string;

const PLANTILLAS_SANTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre}:

¡Jo, jo, jo! Muchas gracias por enviarme tu carta desde ${ciudad}. Esta mañana, mientras nevaba suavemente sobre el taller, los elfos la colocaron en mi escritorio junto a una taza de chocolate caliente y la leí con una gran sonrisa.

Rodolfo ya está practicando sus vuelos nocturnos y el trineo brilla más que nunca para el gran viaje. Sigue llenando ${ciudad} de alegría, buenos deseos y cariño; nosotros en el Polo Norte ya guardamos tu mensaje en nuestro libro dorado de Navidad.

Con todo mi afecto navideño,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Hola, ${nombre}:

¡Qué alegría recibir noticias tuyas desde ${ciudad}! Te agradezco de corazón que te hayas tomado el tiempo de escribirme una carta tan especial.

Aquí en el Polo Norte estamos en plena preparación: los elfos envuelven ilusiones sin descanso, revisan las listas y afinan cada detalle del trineo mientras Rodolfo ilumina el cielo con su nariz roja. Tu mensaje nos dio todavía más energía para esta Nochebuena.

Te mando un abrazo enorme hasta ${ciudad}. ¡Nunca dejes de creer en la magia de la Navidad!

Con cariño,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre}:

Muchas gracias por tu hermosa carta enviada desde ${ciudad}. El viento del norte la trajo directo al buzón principal del Polo Norte y tanto los elfos como yo nos emocionamos al leer tus palabras.

Ya marqué ${ciudad} en nuestro mapa estelar para que Rodolfo nos guíe sin perder el rumbo cuando el trineo despegue entre las estrellas. Mientras tanto, sigue compartiendo bondad y buenos momentos con quienes te rodean.

¡Feliz Navidad y mis mejores deseos!
Santa Claus`,

  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Querido/a ${nombre}:

Gracias por escribirme desde ${ciudad} y compartir tus deseos conmigo. Cada carta que llega al Polo Norte hace que las luces del taller brillen con más fuerza.

Los elfos ya están revisando los últimos preparativos y Rodolfo me recordó hace un momento que debemos guardar un lugar especial en el trineo para pasar por ${ciudad}. Ten la seguridad de que tu carta fue recibida con muchísimo cariño.

Que la paz y la magia navideña te acompañen siempre,
Santa Claus`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus.
 * Diseñada como función asíncrona desacoplada para poder reemplazarla
 * fácilmente por una llamada a un modelo de IA en el futuro.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: DatosCarta): Promise<string> {
  const semilla = `${nombre.trim()}|${ciudad.trim()}|${carta.trim()}`;
  let hash = 0;
  for (let i = 0; i < semilla.length; i += 1) {
    hash = (hash * 31 + semilla.charCodeAt(i)) >>> 0;
  }

  const plantilla = PLANTILLAS_SANTA[hash % PLANTILLAS_SANTA.length];
  return plantilla({
    nombre: nombre.trim(),
    ciudad: ciudad.trim(),
    carta: carta.trim(),
  });
}
