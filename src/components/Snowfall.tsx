interface CopoConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  soloEscritorio?: boolean;
}

const COPOS: CopoConfig[] = [
  { left: "4%", size: 22, duration: "12s", delay: "-2s", opacity: 0.85, drift: "20px" },
  { left: "11%", size: 18, duration: "15s", delay: "-7s", opacity: 0.65, drift: "-16px", soloEscritorio: true },
  { left: "19%", size: 26, duration: "13s", delay: "-4s", opacity: 0.8, drift: "14px" },
  { left: "27%", size: 19, duration: "17s", delay: "-11s", opacity: 0.7, drift: "-20px", soloEscritorio: true },
  { left: "35%", size: 24, duration: "14s", delay: "-1s", opacity: 0.75, drift: "18px" },
  { left: "43%", size: 18, duration: "16s", delay: "-9s", opacity: 0.6, drift: "-12px", soloEscritorio: true },
  { left: "52%", size: 28, duration: "12.5s", delay: "-5s", opacity: 0.85, drift: "16px" },
  { left: "60%", size: 20, duration: "15.5s", delay: "-12s", opacity: 0.65, drift: "-18px", soloEscritorio: true },
  { left: "68%", size: 23, duration: "13.5s", delay: "-3s", opacity: 0.8, drift: "17px" },
  { left: "76%", size: 18, duration: "18s", delay: "-8s", opacity: 0.65, drift: "-14px", soloEscritorio: true },
  { left: "84%", size: 26, duration: "14.5s", delay: "-6s", opacity: 0.8, drift: "15px" },
  { left: "92%", size: 21, duration: "16.5s", delay: "-10s", opacity: 0.7, drift: "-16px" },
  { left: "15%", size: 20, duration: "19s", delay: "-14s", opacity: 0.6, drift: "12px", soloEscritorio: true },
  { left: "48%", size: 22, duration: "17.5s", delay: "-15s", opacity: 0.6, drift: "-14px", soloEscritorio: true },
  { left: "80%", size: 24, duration: "15s", delay: "-13s", opacity: 0.75, drift: "14px" },
];

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {COPOS.map((copo, idx) => (
        <span
          key={idx}
          className={`snowflake ${copo.soloEscritorio ? "hidden sm:block" : "block"}`}
          style={
            {
              left: copo.left,
              fontSize: `${copo.size}px`,
              opacity: copo.opacity,
              animationDuration: copo.duration,
              animationDelay: copo.delay,
              "--snow-drift": copo.drift,
            } as React.CSSProperties
          }
        >
          ❄
        </span>
      ))}
    </div>
  );
}
