"use client";

import { useEffect, useState } from "react";
import { eventDetails } from "@/lib/event";

const initialCountdown = { days: "000", hours: "00", minutes: "00", seconds: "00" };

export default function EventCountdown() {
  const [time, setTime] = useState(initialCountdown);

  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, eventDetails.date.getTime() - Date.now());
      const pad = (number: number, digits = 2) => String(number).padStart(digits, "0");
      setTime({
        days: pad(Math.floor(left / 86_400_000), 3),
        hours: pad(Math.floor(left / 3_600_000) % 24),
        minutes: pad(Math.floor(left / 60_000) % 60),
        seconds: pad(Math.floor(left / 1000) % 60),
      });
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="countdown-panel mt-10 grid grid-cols-4 rounded-2xl border border-[#b99a5a]/25 p-5 sm:p-9" aria-label="Cuenta regresiva para el evento">
      <p className="col-span-4 mb-2 text-center text-[11px] uppercase tracking-[.18em] text-[#8b6b37] sm:text-xs">Falta para la ceremonia</p>
      {([
        [time.days, "Días"], [time.hours, "Horas"], [time.minutes, "Minutos"], [time.seconds, "Segundos"],
      ] as const).map(([value, label]) => (
        <div key={label} className="text-center">
          <span className="font-display text-3xl tabular-nums text-[#18315a] sm:text-5xl">{value}</span>
          <span className="mt-2 block text-[8px] uppercase tracking-[0.2em] text-[#59647a] sm:text-[10px]">{label}</span>
        </div>
      ))}
    </div>
  );
}
