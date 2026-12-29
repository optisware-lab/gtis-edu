import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Em } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getSlot } from "@/lib/content";

type Shot = { slot: string; text: string; /** Phone-only crop */ phone?: string };

const rows: Shot[][] = [
  [
    { slot: "school-band", text: "Trombones, drums and a steady mace out in front." },
    { slot: "nkrumah-words", text: "Pausing to read Dr. Kwame Nkrumah’s words.", phone: "max-sm:aspect-square max-sm:object-[50%_33%]" },
  ],
  [
    { slot: "nkrumah-visit", text: "Learning Ghana’s story where it is remembered." },
    { slot: "march-past", text: "Our younger pupils, arms out and in line." },
  ],
];

/**
 * First section after the hero: four photos in two justified rows. Each photo
 * grows by its own proportions, so a row shares one height with nothing cropped.
 */
export function HighlightsSection() {
  return (
    <section id="highlights" aria-labelledby="highlights-heading" className="pt-20 sm:pt-28">
      <div className="container-x">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 id="highlights-heading" className="text-[clamp(1.75rem,5vw+0.7rem,4rem)] font-light leading-[1.02] tracking-tight text-navy-950">
              <span className="inline-block">we march, we play,</span> <Em>we explore</Em>
            </h2>
            <span className="accent-rule mt-6" aria-hidden="true" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-ink">
              On the school field and out in Ghana, our pupils learn to lead, to keep in step with one another and to be
              proud of where they come from.
            </p>
            <ButtonLink href="/student-life" variant="navy" className="mt-6">
              See student life
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 space-y-8 sm:mt-16 sm:space-y-10">
          {rows.map((row) => (
            <div key={row[0].slot} className="flex flex-col gap-8 sm:flex-row sm:gap-5 lg:gap-7">
              {row.map((shot, i) => (
                <Highlight key={shot.slot} shot={shot} delay={i * 0.12} share={ratio(shot) / row.reduce((sum, s) => sum + ratio(s), 0)} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ratio({ slot }: Shot) {
  const { width, height } = getSlot(slot);
  return (width ?? 4) / (height ?? 3);
}

function Highlight({ shot, delay, share }: { shot: Shot; delay: number; share: number }) {
  const s = getSlot(shot.slot);
  if (!s.src) return null;
  return (
    <div className="min-w-0 sm:basis-0" style={{ flexGrow: ratio(shot) }}>
      <Reveal delay={delay}>
        <figure className="group">
          <div className="overflow-hidden rounded-[1.25rem] bg-navy-100 sm:rounded-[1.75rem]">
            <Image
              src={s.src}
              alt={s.alt}
              width={s.width ?? 1080}
              height={s.height ?? 810}
              sizes={`(min-width: 1280px) ${Math.round(1200 * share)}px, (min-width: 640px) ${Math.round(92 * share)}vw, 92vw`}
              quality={80}
              className={`h-auto w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.035] ${shot.phone ?? ""}`}
            />
          </div>
          <figcaption className="mt-4 leading-snug">
            <span className="block text-lg font-bold tracking-tight text-navy-900">{s.caption}</span>
            <span className="mt-1 block text-base text-ink">{shot.text}</span>
          </figcaption>
        </figure>
      </Reveal>
    </div>
  );
}
