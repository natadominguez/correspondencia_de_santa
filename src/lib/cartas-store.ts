import type { CartaGuardada } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalForCartas = globalThis as typeof globalThis & {
  __correspondenciaSantaCartas?: CartaGuardada[];
};

function getStore(): CartaGuardada[] {
  if (!globalForCartas.__correspondenciaSantaCartas) {
    globalForCartas.__correspondenciaSantaCartas = [];
  }
  return globalForCartas.__correspondenciaSantaCartas;
}

export function guardarCarta(carta: CartaGuardada): CartaGuardada {
  const store = getStore();
  store.unshift(carta);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }
  return carta;
}

export function obtenerCartasRecientes(): CartaGuardada[] {
  return [...getStore()];
}
