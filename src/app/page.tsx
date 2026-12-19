"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { NightVillage } from "@/components/NightVillage";
import { Snowfall } from "@/components/Snowfall";
import { MAX_CARTA_LENGTH, type CartaGuardada } from "@/lib/santa";
import type { CartaResumen } from "@/lib/firestore";

type PestanaBuzon = "postal" | "recientes";

interface PostalVisible {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  carta?: string;
}

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Deseos en familia",
    texto:
      "Querido Santa, este año deseo mucha salud, alegría y momentos inolvidables junto a mi familia.",
  },
  {
    etiqueta: "Un regalo especial",
    texto:
      "Hola Santa, me he esforzado mucho este año y me haría muy feliz recibir un libro de aventuras o un juego de mesa.",
  },
  {
    etiqueta: "Saludo a Rodolfo y los elfos",
    texto:
      "Querido Santa, quiero mandarles un abrazo enorme a ti, a Rodolfo y a todos los elfos que trabajan con tanto cariño en el taller.",
  },
  {
    etiqueta: "Paz y amistad",
    texto:
      "Querido Santa, mi mayor deseo esta Navidad es que haya paz, generosidad y muchas sonrisas en todos los hogares.",
  },
];

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [campanasActivas, setCampanasActivas] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<PostalVisible | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaResumen[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const timerCampanasRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function cargarCartasRecientes() {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaResumen[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial; se reintenta al enviar o cambiar de pestaña
    } finally {
      setCargandoRecientes(false);
    }
  }

  useEffect(() => {
    let cancelado = false;

    async function inicializarBuzon() {
      try {
        const res = await fetch("/api/cartas", { cache: "no-store" });
        if (!res.ok || cancelado) return;
        const data = (await res.json()) as { cartas?: CartaResumen[] };
        if (!cancelado && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      } catch {
        // Silencioso en carga inicial; se reintenta al enviar o cambiar de pestaña
      } finally {
        if (!cancelado) {
          setCargandoRecientes(false);
        }
      }
    }

    void inicializarBuzon();
    return () => {
      cancelado = true;
      if (timerCampanasRef.current) {
        clearTimeout(timerCampanasRef.current);
      }
    };
  }, []);

  function activarCampanasPorEnvio() {
    if (timerCampanasRef.current) {
      clearTimeout(timerCampanasRef.current);
    }
    setCampanasActivas(true);
    timerCampanasRef.current = setTimeout(() => {
      setCampanasActivas(false);
    }, 3200);
  }

  function aplicarSugerencia(textoSugerencia: string) {
    setError(null);
    setCarta(textoSugerencia.slice(0, MAX_CARTA_LENGTH));
  }

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa antes de enviarla."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(
        `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");
    activarCampanasPorEnvio();

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        respuesta?: string;
        carta?: CartaGuardada;
        error?: string;
      };

      const respuestaTexto = data.respuesta ?? data.carta?.respuesta;

      if (!res.ok || !respuestaTexto) {
        setError(
          data.error ??
            "No pudimos entregar tu carta en este momento. Inténtalo de nuevo."
        );
        return;
      }

      setPostalActual(
        data.carta ?? {
          id: `${Date.now()}`,
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
          respuesta: respuestaTexto,
          creadaEn: new Date().toISOString(),
        }
      );
      setCarta("");
      activarCampanasPorEnvio();
      await cargarCartasRecientes();
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  }

  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;
  const campanasEnMovimiento = enviando || campanasActivas;

  return (
    <div className="relative min-h-screen flex flex-col">
      <NightVillage />
      <Snowfall />

      {/* Encabezado navideño oscuro */}
      <header className="relative z-10 border-b border-[#254463]/80 bg-[#081529]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5c451]">
              Oficina Postal del Polo Norte
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#faf3e6] tracking-tight">
              La Correspondencia de Santa
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#3a6152] bg-[#153127] px-3.5 py-1.5 text-xs font-medium text-[#f3dfb8]">
            <span aria-hidden="true">✉️</span>
            <span>Correo Exprés Navideño</span>
          </div>
        </div>
      </header>

      {/* Contenido principal en dos paneles */}
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-start">
          {/* Panel Izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="lg:col-span-6 rounded-2xl border border-[#2a4a6b] bg-[#0d1e33]/88 backdrop-blur-md p-5 sm:p-7 shadow-[0_18px_42px_-16px_rgba(0,0,0,0.75)]"
          >
            <div className="mb-5">
              <h2
                id="titulo-formulario"
                className="font-serif text-xl sm:text-2xl font-semibold text-[#faf3e6]"
              >
                Escribe tu carta para Santa
              </h2>
              <p className="mt-1 text-sm text-[#c7d1ca]">
                Cuéntale a Santa quién eres, desde dónde escribes y cuáles son
                tus deseos para esta Navidad.
              </p>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-semibold text-[#f1e6d2] mb-1.5"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ej. Sofía Martínez"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    disabled={enviando}
                    className="w-full rounded-xl border border-[#335a4c] bg-[#0c1b16] px-3.5 py-2.5 text-sm text-[#faf3e6] placeholder:text-[#7e958b] focus:border-[#f5c451] focus:outline-none focus:ring-2 focus:ring-[#f5c451]/25 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="block text-sm font-semibold text-[#f1e6d2] mb-1.5"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ej. Monterrey"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    disabled={enviando}
                    className="w-full rounded-xl border border-[#335a4c] bg-[#0c1b16] px-3.5 py-2.5 text-sm text-[#faf3e6] placeholder:text-[#7e958b] focus:border-[#f5c451] focus:outline-none focus:ring-2 focus:ring-[#f5c451]/25 disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Chips de sugerencias rápidas */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#f5c451] mb-2">
                  Sugerencias rápidas para tu carta
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia.etiqueta}
                      type="button"
                      disabled={enviando}
                      onClick={() => aplicarSugerencia(sugerencia.texto)}
                      className="rounded-full border border-[#355e4f] bg-[#18352b] px-3 py-1.5 text-xs font-medium text-[#f3dfb8] transition-colors duration-200 hover:border-[#f5c451] hover:bg-[#d97706] hover:text-[#14110f] focus:outline-none focus:ring-2 focus:ring-[#f5c451]/40 disabled:opacity-50 cursor-pointer"
                    >
                      + {sugerencia.etiqueta}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-[#f1e6d2]"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      caracteresRestantes <= 40
                        ? "text-[#fca5a5]"
                        : "text-[#9fb2a8]"
                    }`}
                  >
                    {carta.length}/{MAX_CARTA_LENGTH}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  required
                  rows={5}
                  maxLength={MAX_CARTA_LENGTH}
                  placeholder="Querido Santa, este año..."
                  value={carta}
                  onChange={(e) => setCarta(e.target.value)}
                  disabled={enviando}
                  className="w-full resize-y rounded-xl border border-[#335a4c] bg-[#0c1b16] px-3.5 py-3 text-sm leading-relaxed text-[#faf3e6] placeholder:text-[#7e958b] focus:border-[#f5c451] focus:outline-none focus:ring-2 focus:ring-[#f5c451]/25 disabled:opacity-60"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#b91c1c] bg-[#451316] px-4 py-3 text-sm font-medium text-[#fecaca]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                className="w-full rounded-xl bg-[#b91c1c] px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-colors duration-200 hover:bg-[#15803d] focus:outline-none focus:ring-2 focus:ring-[#f5c451]/50 focus:ring-offset-2 focus:ring-offset-[#122720] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer"
              >
                {enviando
                  ? "Enviando al Polo Norte..."
                  : "Enviar carta al Polo Norte"}
              </button>
            </form>
          </section>

          {/* Panel Derecho: Buzón Postal Navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="lg:col-span-6 rounded-2xl border border-[#2a4a6b] bg-[#0d1e33]/88 backdrop-blur-md shadow-[0_18px_42px_-16px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Cabecera del buzón con campanas y pestañas */}
            <div className="border-b border-[#274666] bg-[#122943]/90 px-5 pt-5 pb-0 sm:px-7">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-0.5 text-xl"
                    title="Campanas del buzón"
                  >
                    <span className={campanasEnMovimiento ? "bell-swinging" : ""}>
                      🔔
                    </span>
                    <span
                      className={campanasEnMovimiento ? "bell-swinging" : ""}
                      style={
                        campanasEnMovimiento
                          ? { animationDelay: "0.15s" }
                          : undefined
                      }
                    >
                      🔔
                    </span>
                  </span>
                  <h2
                    id="titulo-buzon"
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#faf3e6]"
                  >
                    Buzón postal navideño
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#f5c451]">
                  {cartasRecientes.length}{" "}
                  {cartasRecientes.length === 1 ? "carta" : "cartas"}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Secciones del buzón navideño"
                className="flex gap-2"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={pestanaActiva === "postal"}
                  onClick={() => setPestanaActiva("postal")}
                  className={`rounded-t-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    pestanaActiva === "postal"
                      ? "bg-[#122720] text-[#f5c451] border border-b-0 border-[#25473b]"
                      : "text-[#bfd0c6] hover:bg-[#1f4236] hover:text-[#faf3e6]"
                  }`}
                >
                  Postal de Santa
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={pestanaActiva === "recientes"}
                  onClick={() => {
                    setPestanaActiva("recientes");
                    void cargarCartasRecientes();
                  }}
                  className={`rounded-t-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    pestanaActiva === "recientes"
                      ? "bg-[#122720] text-[#f5c451] border border-b-0 border-[#25473b]"
                      : "text-[#bfd0c6] hover:bg-[#1f4236] hover:text-[#faf3e6]"
                  }`}
                >
                  Cartas recientes
                </button>
              </div>
            </div>

            {/* Cuerpo del buzón */}
            <div className="p-5 sm:p-7">
              {pestanaActiva === "postal" ? (
                enviando ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#386655] bg-[#0e201a] px-6 py-14 text-center"
                  >
                    <div
                      aria-hidden="true"
                      className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#b91c1c]/25 text-2xl animate-bounce"
                    >
                      🧝
                    </div>
                    <p className="font-serif text-lg font-semibold text-[#faf3e6]">
                      Los elfos están entregando tu carta...
                    </p>
                    <p className="mt-1.5 text-sm text-[#b9c8bf]">
                      Santa está preparando tu sello postal en el taller del Polo
                      Norte.
                    </p>
                  </div>
                ) : postalActual ? (
                  <article className="rounded-2xl border border-[#355f50] bg-[#163128] shadow-md overflow-hidden">
                    <div className="h-2.5 w-full airmail-stripe" />
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-[#355f50] pb-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f5c451]">
                            Respuesta Oficial del Polo Norte
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#faf3e6]">
                            Para: {postalActual.nombre} · {postalActual.ciudad}
                          </p>
                        </div>

                        <div className="rounded-lg border-2 border-[#f87171]/80 bg-[#451418] px-3 py-1.5 text-center rotate-2">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#fecaca]">
                            Polo Norte
                          </p>
                          <p className="text-[10px] font-medium text-[#fca5a5]">
                            Correo Aéreo
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 whitespace-pre-line text-sm sm:text-[15px] leading-relaxed text-[#f1e7d5]">
                        {postalActual.respuesta}
                      </div>

                      {postalActual.carta && (
                        <div className="mt-5 rounded-xl border border-[#2d5245] bg-[#0e201a] px-4 py-3 text-xs text-[#c7d3cc]">
                          <span className="font-semibold text-[#f5c451]">
                            Tu mensaje enviado:{" "}
                          </span>
                          &ldquo;{postalActual.carta}&rdquo;
                        </div>
                      )}
                    </div>
                    <div className="h-2 w-full airmail-stripe" />
                  </article>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#355f50] bg-[#0e201a] px-6 py-12 text-center">
                    <div
                      aria-hidden="true"
                      className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1a4334] text-2xl"
                    >
                      🎄
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#faf3e6]">
                      Tu postal de Santa aparecerá aquí
                    </h3>
                    <p className="mt-1.5 max-w-sm text-sm text-[#b9c8bf]">
                      Completa el formulario de la izquierda y envíala al Polo
                      Norte para recibir una respuesta personalizada de Santa.
                    </p>
                  </div>
                )
              ) : cargandoRecientes ? (
                <p className="py-10 text-center text-sm text-[#b9c8bf]">
                  Revisando el buzón del Polo Norte...
                </p>
              ) : cartasRecientes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#355f50] bg-[#0e201a] px-6 py-12 text-center">
                  <p className="font-serif text-lg font-semibold text-[#faf3e6]">
                    Aún no hay cartas en el buzón
                  </p>
                  <p className="mt-1 text-sm text-[#b9c8bf]">
                    Sé la primera persona en enviar una carta a Santa hoy.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {cartasRecientes.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#2d5245] bg-[#0e201a] p-4 transition-colors hover:border-[#f5c451]/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#faf3e6]">
                          {item.nombre}{" "}
                          <span className="font-normal text-[#b9c8bf]">
                            desde {item.ciudad}
                          </span>
                        </p>
                        <time
                          dateTime={item.createdAt}
                          className="text-xs text-[#9cb0a5]"
                        >
                          {formatearFecha(item.createdAt)}
                        </time>
                      </div>
                      <p className="mt-2 text-sm text-[#e2d8c5] line-clamp-3">
                        &ldquo;{item.respuesta}&rdquo;
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        {typeof item.nivel_espiritu_navideño === "number" ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#3a6152] bg-[#153127] px-2.5 py-1 text-xs font-semibold text-[#f5c451]">
                            <span aria-hidden="true">✨</span>
                            Espíritu navideño: {item.nivel_espiritu_navideño}/10
                          </span>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setPostalActual(item);
                            setPestanaActiva("postal");
                          }}
                          className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#f5c451] transition-colors duration-200 hover:bg-[#b91c1c] hover:text-white cursor-pointer"
                        >
                          Ver postal de Santa →
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Footer con nieve blanca acumulada */}
      <footer className="relative z-10 mt-10 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="block h-10 sm:h-14 w-full text-white"
        >
          <path
            fill="currentColor"
            d="M0,48 C160,84 320,14 480,46 C640,78 800,20 960,50 C1120,80 1280,22 1440,52 L1440,90 L0,90 Z"
          />
        </svg>
        <div className="bg-white px-4 pb-5 pt-1 text-center text-xs sm:text-sm font-medium text-[#163a2c]">
          ❄️ La Correspondencia de Santa · Servicio Postal del Polo Norte ❄️
        </div>
      </footer>
    </div>
  );
}
