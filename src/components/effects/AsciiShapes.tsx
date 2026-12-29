"use client";

import { useRef, useState } from "react";
import type { ShapeName } from "@/effects/asciiShapes";
import { useEngine } from "@/lib/motion";

const load = () => import("@/effects/asciiShapes").then((m) => m.mount);

const shapes: { shape: ShapeName; label: string; description: string }[] = [
  { shape: "block", label: "Preschool", description: "a building block" },
  { shape: "book", label: "Primary", description: "an open book" },
  { shape: "cap", label: "Junior High", description: "a graduation cap" },
];

/** A slowly swaying 3D object typed out in characters, one for each department. */
export function AsciiShapes({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useEngine(host, load);
  const [active, setActive] = useState<ShapeName>("block");
  const current = shapes.find((s) => s.shape === active)!;

  return (
    <div className={className}>
      <div
        ref={host}
        role="img"
        aria-label={`${current.label}: ${current.description} drawn with text characters`}
        data-shape={active}
        className="ascii-stage relative mx-auto aspect-square w-full max-w-[30rem]"
      />
      <div role="group" aria-label="Choose a shape" className="mt-2 flex flex-wrap justify-center gap-2">
        {shapes.map((s) => (
          <button
            key={s.shape}
            type="button"
            aria-pressed={active === s.shape}
            onClick={() => {
              setActive(s.shape);
              engine.current?.morphTo(s.shape);
            }}
            className="min-h-11 rounded-full border border-navy-900/25 px-4 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 aria-pressed:border-navy-900 aria-pressed:bg-navy-900 aria-pressed:text-white sm:px-5"
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
