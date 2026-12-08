import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { departments } from "@/lib/content";

const labelColors = ["text-gold-300", "text-[#8fd19e]", "text-[#9fd3f5]"];

/** GIUC programme cards: full photo, gradient, coloured stage label, bold title. */
export function DepartmentCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((d, i) => (
        <Reveal as="li" key={d.slug} delay={i * 0.12}>
          <Link
            href={`/academics/${d.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-lift"
          >
            <Photo
              slot={d.photoKey}
              showCaption={false}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className={`text-xs font-bold uppercase tracking-[0.16em] ${labelColors[i % 3]}`}>{d.kicker}</p>
              <h3 className="mt-1.5 text-[1.7rem] font-extrabold uppercase leading-tight">{d.name}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">{d.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Explore {d.name}
                <ArrowRight className="h-4 w-4 text-gold-300 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
