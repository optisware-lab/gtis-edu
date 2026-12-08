import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * GIUC-style heading: a light lowercase lead-in with a heavy UPPERCASE keyword
 * (wrap the keyword in <Em>), or a fully uppercase bold title.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
}) {
  const center = align === "center";
  const light = tone === "light";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${light ? "on-dark" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "on-dark" : ""}`}>{eyebrow}</p>}
      <h2
        id={id}
        className={`mt-3 text-[clamp(1.9rem,4.2vw,3.1rem)] font-light leading-[1.08] tracking-tight ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      <span className={`accent-rule mt-5 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      {intro && (
        <p className={`mt-5 text-[1.05rem] leading-relaxed ${center ? "mx-auto" : ""} max-w-2xl ${light ? "text-white/80" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/** Heavy uppercase keyword inside a heading (GIUC "are ENDLESS" style). */
export function Em({ children }: { children: ReactNode }) {
  return (
    <strong className="font-extrabold uppercase not-italic text-navy-900 [.on-dark_&]:text-gold-300">{children}</strong>
  );
}
