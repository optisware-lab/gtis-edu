import Image from "next/image";
import {
  Apple,
  BookOpen,
  Briefcase,
  Cake,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Palette,
  School,
  Shapes,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getSlot } from "@/lib/content";

type Tone = "navy" | "teal" | "gold" | "ivory";

const art: Record<string, { tone: Tone; icon: LucideIcon; motif: "rings" | "diamonds" | "arcs" | "grid" }> = {
  hero: { tone: "navy", icon: Sparkles, motif: "rings" },
  welcome: { tone: "teal", icon: BookOpen, motif: "arcs" },
  preschool: { tone: "gold", icon: Shapes, motif: "rings" },
  primary: { tone: "teal", icon: Palette, motif: "grid" },
  jhs: { tone: "navy", icon: BookOpen, motif: "diamonds" },
  "traditional-day": { tone: "gold", icon: Landmark, motif: "diamonds" },
  "career-day": { tone: "navy", icon: Briefcase, motif: "grid" },
  "fruit-day": { tone: "teal", icon: Apple, motif: "rings" },
  graduation: { tone: "navy", icon: GraduationCap, motif: "arcs" },
  quizzes: { tone: "ivory", icon: Trophy, motif: "diamonds" },
  community: { tone: "teal", icon: HeartHandshake, motif: "arcs" },
  campus: { tone: "ivory", icon: School, motif: "grid" },
  "yellow-day": { tone: "gold", icon: Sparkles, motif: "rings" },
  anniversary: { tone: "navy", icon: Cake, motif: "arcs" },
  "open-day": { tone: "teal", icon: Users, motif: "grid" },
};

const tones: Record<Tone, { bg: string; fg: string; line: string; label: string }> = {
  navy: { bg: "bg-navy-900", fg: "text-gold-300", line: "#dbb965", label: "text-ivory-100" },
  teal: { bg: "bg-teal-700", fg: "text-gold-200", line: "#f2e4bd", label: "text-ivory-50" },
  gold: { bg: "bg-gold-400", fg: "text-navy-900", line: "#0c1d3c", label: "text-navy-950" },
  ivory: { bg: "bg-ivory-200", fg: "text-navy-800", line: "#a9822c", label: "text-navy-900" },
};

type PhotoProps = {
  slot: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showCaption?: boolean;
  /** Override image source/alt (e.g. gallery items with their own photo) */
  src?: string | null;
  alt?: string;
  caption?: string;
  /** Show the "Illustrative photo" label on stand-in photos (off for tiny or round crops). */
  badge?: boolean;
  /** Override whether the photo is an illustrative stand-in (gallery items pass this). */
  illustrative?: boolean;
};

/**
 * Renders an approved GTIS photograph when one is configured in
 * content/media.json. Until then it renders a branded artwork panel, so the
 * site never passes off stock imagery as GTIS students.
 */
export function Photo({
  slot,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  showCaption = true,
  src,
  alt,
  caption,
  badge = true,
  illustrative,
}: PhotoProps) {
  const s = getSlot(slot);
  const imgSrc = src !== undefined ? src : s.src;
  const imgAlt = alt ?? s.alt;
  const label = caption ?? s.caption;
  const isStandIn = illustrative ?? (src === undefined && Boolean(s.credit));

  if (imgSrc) {
    return (
      <div className={`relative overflow-hidden bg-navy-100 ${className}`}>
        <Image src={imgSrc} alt={imgAlt} fill sizes={sizes} priority={priority} quality={80} className="object-cover" />
        {isStandIn && badge && <IllustrativeBadge />}
      </div>
    );
  }

  const a = art[slot] ?? { tone: "navy" as Tone, icon: Sparkles, motif: "rings" as const };
  const t = tones[a.tone];
  const Icon = a.icon;

  return (
    <div
      role="img"
      aria-label={`Illustration: ${label}`}
      className={`grain relative isolate overflow-hidden ${t.bg} ${className}`}
    >
      <div className="kente-weave absolute inset-0 opacity-70" />
      <Motif kind={a.motif} color={t.line} />
      <div className="absolute inset-0 grid place-items-center">
        <Icon aria-hidden="true" strokeWidth={1.1} className={`h-[22%] w-[22%] max-h-28 max-w-28 ${t.fg} opacity-90`} />
      </div>
      {showCaption && label && (
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <span className={`text-sm font-bold uppercase tracking-[0.12em] ${t.label}`}>{label}</span>
          <span className={`text-[0.6rem] font-semibold uppercase tracking-[0.24em] ${t.label} opacity-70`}>GTIS</span>
        </div>
      )}
    </div>
  );
}

/** Marks a freely licensed stand-in photo so it is never mistaken for GTIS pupils. */
export function IllustrativeBadge({ className = "left-3 top-3" }: { className?: string }) {
  return (
    <span className={`pointer-events-none absolute z-10 rounded-full bg-black/55 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm ${className}`}>
      Illustrative photo
    </span>
  );
}

function Motif({ kind, color }: { kind: "rings" | "diamonds" | "arcs" | "grid"; color: string }) {
  const common = { fill: "none", stroke: color, strokeOpacity: 0.35 } as const;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {kind === "rings" &&
        [40, 70, 100, 130, 160, 190].map((r) => <circle key={r} cx="200" cy="150" r={r} {...common} strokeWidth={r % 60 === 10 ? 1.4 : 0.7} />)}
      {kind === "diamonds" &&
        [30, 60, 90, 120, 150].map((d) => (
          <path key={d} d={`M200 ${150 - d * 1.3}L${200 + d * 1.3} 150L200 ${150 + d * 1.3}L${200 - d * 1.3} 150Z`} {...common} strokeWidth={0.9} />
        ))}
      {kind === "arcs" &&
        [60, 100, 140, 180, 220, 260].map((r) => <circle key={r} cx="0" cy="300" r={r} {...common} strokeWidth={0.9} />)}
      {kind === "grid" &&
        Array.from({ length: 9 }).map((_, i) => (
          <g key={i}>
            <line x1={i * 50} y1="0" x2={i * 50} y2="300" {...common} strokeWidth={0.6} />
            <line x1="0" y1={i * 40} x2="400" y2={i * 40} {...common} strokeWidth={0.6} />
          </g>
        ))}
      <path d="M200 40l6 10-6 10-6-10z" fill={color} fillOpacity={0.5} />
    </svg>
  );
}
