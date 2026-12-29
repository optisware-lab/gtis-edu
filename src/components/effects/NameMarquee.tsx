"use client";

import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { PauseOffscreen } from "./PauseOffscreen";

export type MarqueeItem = { label: string; href: string };

const hues = ["hover:text-navy-800 focus-visible:text-navy-800", "hover:text-gold-700 focus-visible:text-gold-700", "hover:text-crimson-600 focus-visible:text-crimson-600", "hover:text-teal-600 focus-visible:text-teal-600"];

function Row({ items, reverse, label }: { items: MarqueeItem[]; reverse?: boolean; label: string }) {
  const list = (copy: boolean) => (
    <ul className={`marquee-set ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined} aria-label={copy ? undefined : label}>
      {items.map((it, i) => (
        <li key={it.label} className="flex items-center">
          <Link
            href={it.href}
            tabIndex={copy ? -1 : undefined}
            className={`block whitespace-nowrap px-5 py-2 text-[clamp(1.5rem,3.4vw,2.6rem)] font-extrabold tracking-tight text-[#7a8896] transition-colors duration-300 sm:px-7 ${hues[i % hues.length]}`}
          >
            {it.label}
          </Link>
          <span className="h-2 w-2 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-row">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

/** Two rows of names looping in opposite directions. Hover, focus or the button pauses them. */
export function NameMarquee({ top, bottom }: { top: MarqueeItem[]; bottom: MarqueeItem[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee relative" data-paused={paused}>
      <PauseOffscreen className="space-y-2">
        <Row items={top} label="Classes at GTIS" />
        <Row items={bottom} reverse label="Events at GTIS" />
      </PauseOffscreen>
      <div className="container-x mt-5 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play moving names" : "Pause moving names"}
          className="grid h-11 w-11 place-items-center rounded-full border border-ivory-200 text-navy-900 transition hover:bg-navy-100"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
