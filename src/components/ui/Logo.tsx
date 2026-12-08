import Image from "next/image";
import { logo } from "@/lib/content";

/** Official GTIS crest plus wordmark. */
export function Logo({ tone = "dark", compact = false, size = 52 }: { tone?: "dark" | "light"; compact?: boolean; size?: number }) {
  const title = tone === "light" ? "text-white" : "text-navy-900";
  const sub = tone === "light" ? "text-gold-300" : "text-gold-700";
  const l = logo as { src: string | null; alt: string };

  return (
    <span className="flex items-center gap-3">
      {l.src ? (
        <Image
          src={l.src}
          alt={compact ? l.alt : ""}
          width={size}
          height={Math.round(size * (439 / 455))}
          className="shrink-0 drop-shadow-[0_2px_6px_rgb(0_0_0/0.18)]"
          style={{ width: size, height: "auto" }}
          priority
        />
      ) : null}
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`text-[1.05rem] font-extrabold uppercase tracking-tight sm:text-[1.15rem] ${title}`}>
            Golden Treasures
          </span>
          <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${sub}`}>International School</span>
        </span>
      )}
    </span>
  );
}
