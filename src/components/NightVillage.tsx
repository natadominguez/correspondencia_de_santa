export function NightVillage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Cielo nocturno invernal */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #061021 0%, #0b1c36 48%, #122a48 82%, #193757 100%)",
        }}
      />

      {/* Luna cálida y estrellas sutiles */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-x-0 top-0 h-[55vh] w-full opacity-90"
      >
        <defs>
          <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#fde68a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Halo lunar */}
        <circle cx="1220" cy="96" r="95" fill="url(#moon-glow)" />
        <circle cx="1220" cy="96" r="34" fill="#fef9c3" />
        <circle cx="1208" cy="88" r="30" fill="#09162b" opacity="0.22" />

        {/* Estrellas */}
        <g fill="#fef9c3">
          <circle cx="95" cy="64" r="1.6" opacity="0.85" />
          <circle cx="180" cy="112" r="1.2" opacity="0.6" />
          <circle cx="260" cy="48" r="2" opacity="0.9" />
          <circle cx="345" cy="92" r="1.3" opacity="0.65" />
          <circle cx="430" cy="54" r="1.7" opacity="0.8" />
          <circle cx="520" cy="128" r="1.2" opacity="0.55" />
          <circle cx="615" cy="42" r="1.8" opacity="0.85" />
          <circle cx="710" cy="86" r="1.4" opacity="0.7" />
          <circle cx="805" cy="58" r="2.1" opacity="0.9" />
          <circle cx="890" cy="118" r="1.3" opacity="0.6" />
          <circle cx="980" cy="44" r="1.6" opacity="0.8" />
          <circle cx="1075" cy="94" r="1.4" opacity="0.7" />
          <circle cx="1345" cy="62" r="1.8" opacity="0.85" />
          <circle cx="1390" cy="130" r="1.2" opacity="0.6" />
          <circle cx="145" cy="195" r="1.4" opacity="0.5" />
          <circle cx="485" cy="210" r="1.5" opacity="0.5" />
          <circle cx="940" cy="185" r="1.4" opacity="0.55" />
        </g>
      </svg>

      {/* Paisaje de colinas, pinos nevados y casas de jengibre */}
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[44vh] min-h-[250px] max-h-[380px] w-full"
      >
        <defs>
          <radialGradient id="window-warm" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>

        {/* Colinas lejanas */}
        <path
          d="M0,190 Q240,120 520,175 T1040,165 T1440,185 L1440,340 L0,340 Z"
          fill="#0f253d"
        />
        <path
          d="M0,225 Q320,165 660,215 T1220,200 T1440,220 L1440,340 L0,340 Z"
          fill="#15314b"
        />

        {/* Pinos nevados de fondo */}
        <g>
          {/* Pino 1 */}
          <polygon points="85,225 112,155 139,225" fill="#133d33" />
          <polygon points="94,185 112,140 130,185" fill="#184d40" />
          <path d="M98,176 Q112,184 126,176 L112,140 Z" fill="#e2e8f0" opacity="0.85" />

          {/* Pino 2 */}
          <polygon points="340,228 364,168 388,228" fill="#133d33" />
          <path d="M350,195 Q364,202 378,195 L364,168 Z" fill="#e2e8f0" opacity="0.85" />

          {/* Pino 3 */}
          <polygon points="680,222 710,145 740,222" fill="#133d33" />
          <polygon points="691,182 710,132 729,182" fill="#184d40" />
          <path d="M695,168 Q710,176 725,168 L710,132 Z" fill="#f1f5f9" opacity="0.9" />

          {/* Pino 4 */}
          <polygon points="1030,228 1056,162 1082,228" fill="#133d33" />
          <path d="M1041,192 Q1056,200 1071,192 L1056,162 Z" fill="#e2e8f0" opacity="0.85" />

          {/* Pino 5 */}
          <polygon points="1315,225 1344,150 1373,225" fill="#133d33" />
          <path d="M1327,184 Q1344,193 1361,184 L1344,150 Z" fill="#f1f5f9" opacity="0.9" />
        </g>

        {/* Casa de jengibre izquierda */}
        <g transform="translate(150, 148)">
          {/* Chimenea */}
          <rect x="92" y="12" width="18" height="32" rx="2" fill="#6b2f14" />
          <ellipse cx="101" cy="12" rx="11" ry="4" fill="#ffffff" />
          {/* Cuerpo jengibre */}
          <rect x="14" y="52" width="112" height="74" rx="4" fill="#8b4513" />
          <rect x="14" y="52" width="112" height="74" rx="4" fill="none" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.7" />
          {/* Techo con nieve */}
          <polygon points="2,56 70,4 138,56" fill="#5c2a0e" />
          <path d="M0,56 Q16,66 32,56 Q48,66 64,56 Q70,58 76,56 Q92,66 108,56 Q124,66 140,56 L70,2 Z" fill="#ffffff" />
          {/* Puerta y ventanas iluminadas */}
          <path d="M56,126 L56,88 A14,14 0 0,1 84,88 L84,126 Z" fill="#4a1e09" stroke="#f8fafc" strokeWidth="2.5" />
          <rect x="26" y="76" width="20" height="22" rx="3" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2" />
          <rect x="94" y="76" width="20" height="22" rx="3" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2" />
          {/* Dulces decorativos */}
          <circle cx="70" cy="36" r="5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        </g>

        {/* Casa de jengibre central (taller / correo) */}
        <g transform="translate(465, 134)">
          <rect x="24" y="20" width="20" height="34" rx="2" fill="#6b2f14" />
          <ellipse cx="34" cy="20" rx="12" ry="4" fill="#ffffff" />
          {/* Cuerpo */}
          <rect x="16" y="56" width="144" height="84" rx="5" fill="#9a4e1c" />
          {/* Techo */}
          <polygon points="2,62 88,6 174,62" fill="#5c2a0e" />
          <path d="M0,62 Q18,74 36,62 Q54,74 72,62 Q88,72 104,62 Q122,74 140,62 Q158,74 176,62 L88,4 Z" fill="#ffffff" />
          {/* Ventana redonda arriba */}
          <circle cx="88" cy="40" r="10" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2.5" />
          {/* Puerta doble */}
          <path d="M72,140 L72,96 A16,16 0 0,1 104,96 L104,140 Z" fill="#4a1e09" stroke="#ffffff" strokeWidth="3" />
          {/* Ventanas laterales */}
          <rect x="30" y="84" width="26" height="26" rx="4" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="120" y="84" width="26" height="26" rx="4" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2.5" />
          {/* Detalles caramelo */}
          <circle cx="43" cy="70" r="4" fill="#16a34a" />
          <circle cx="133" cy="70" r="4" fill="#dc2626" />
        </g>

        {/* Casa de jengibre derecha */}
        <g transform="translate(830, 146)">
          <rect x="100" y="14" width="18" height="30" rx="2" fill="#6b2f14" />
          <ellipse cx="109" cy="14" rx="11" ry="4" fill="#ffffff" />
          <rect x="14" y="52" width="118" height="76" rx="4" fill="#8b4513" />
          <polygon points="2,58 73,6 144,58" fill="#5c2a0e" />
          <path d="M0,58 Q18,68 36,58 Q54,68 72,58 Q90,68 108,58 Q126,68 146,58 L73,4 Z" fill="#ffffff" />
          <path d="M59,128 L59,90 A14,14 0 0,1 87,90 L87,128 Z" fill="#4a1e09" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="26" y="76" width="22" height="22" rx="3" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2" />
          <rect x="98" y="76" width="22" height="22" rx="3" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2" />
          <circle cx="73" cy="36" r="5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        </g>

        {/* Casa de jengibre pequeña extremo derecho */}
        <g transform="translate(1135, 160)">
          <rect x="14" y="46" width="96" height="66" rx="4" fill="#9a4e1c" />
          <polygon points="2,50 62,8 122,50" fill="#5c2a0e" />
          <path d="M0,50 Q15,60 30,50 Q45,60 60,50 Q75,60 90,50 Q105,60 124,50 L62,6 Z" fill="#ffffff" />
          <path d="M50,112 L50,80 A12,12 0 0,1 74,80 L74,112 Z" fill="#4a1e09" stroke="#ffffff" strokeWidth="2" />
          <rect x="24" y="68" width="18" height="18" rx="3" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2" />
          <rect x="82" y="68" width="18" height="18" rx="3" fill="url(#window-warm)" stroke="#ffffff" strokeWidth="2" />
        </g>

        {/* Nieve blanca acumulada en primer plano */}
        <path
          d="M0,264 Q180,242 360,266 T720,258 T1080,268 T1440,256 L1440,340 L0,340 Z"
          fill="#e2e8f0"
        />
        <path
          d="M0,278 Q220,258 460,282 T960,274 T1440,280 L1440,340 L0,340 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}
