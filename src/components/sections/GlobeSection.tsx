"use client";

import { useRef, useState } from "react";
import { CITIES, distanceFromHome, type City } from "@/effects/cities";
import { useEngine } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";

const load = () => import("@/effects/globe").then((m) => m.mount);
const km = new Intl.NumberFormat("en-GB");

/** Dotted globe with arcs from Tema. Drag or use the arrow keys to spin it. */
export function GlobeSection() {
  const host = useRef<HTMLDivElement>(null);
  const engine = useEngine(host, load);
  const [city, setCity] = useState<City | null>(null);

  return (
    <section aria-labelledby="globe-heading" className="on-dark relative isolate mt-24 overflow-hidden bg-navy-950 py-20 text-white sm:mt-32 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id="globe-heading" className="text-[clamp(1.9rem,4.2vw,3.1rem)] font-light leading-[1.08] tracking-tight">
            Tema, where the world <strong className="font-extrabold uppercase text-gold-300">measures from.</strong>
          </h2>
          <span className="accent-rule mt-5" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/80">
            The Greenwich Meridian, 0° longitude, runs through our city, about 630 km north of the Equator. Choose a
            city to see how far it is from Tema.
          </p>
          <ul className="mt-8 grid gap-2 min-[420px]:grid-cols-2">
            {CITIES.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  aria-pressed={city === c}
                  onClick={() => {
                    const next = city === c ? null : c;
                    setCity(next);
                    engine.current?.focus(next);
                  }}
                  className="flex min-h-12 w-full items-baseline justify-between gap-3 rounded-xl border border-white/20 px-4 py-3 text-left transition-colors hover:border-gold-300 aria-pressed:border-gold-400 aria-pressed:bg-gold-400 aria-pressed:text-navy-950"
                >
                  <span className="font-semibold">{c.name}</span>
                  <span className="whitespace-nowrap text-sm tabular-nums opacity-85">{km.format(distanceFromHome(c))} km</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="lg:col-span-7">
          <div
            ref={host}
            role="application"
            tabIndex={0}
            aria-label="Globe with lines from Tema to eight cities"
            aria-describedby="globe-help"
            className="globe relative mx-auto aspect-square w-full max-w-[40rem] touch-pan-y select-none rounded-full"
          />
          <p id="globe-help" className="mt-3 text-center text-sm text-white/75">
            Drag to spin, or use the arrow keys.
          </p>
        </div>
      </div>
    </section>
  );
}
