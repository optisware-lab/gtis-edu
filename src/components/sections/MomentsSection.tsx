import Link from "next/link";
import { GlassLens } from "@/components/effects/GlassLens";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getSlot, site } from "@/lib/content";

const tiles = [
  { slot: "trip-friends", className: "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto" },
  { slot: "zipline", className: "aspect-[3/4] lg:row-span-2 lg:aspect-auto" },
  { slot: "fun-day-2", className: "aspect-[3/4] lg:row-span-2 lg:aspect-auto" },
  { slot: "march-past", className: "col-span-2 aspect-[16/9] lg:aspect-auto lg:min-h-[16rem]" },
];

/** Photo-led, emotional band of real GTIS moments in the brand blue and yellow. */
export function MomentsSection() {
  return (
    <section aria-labelledby="moments-heading" className="on-dark relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
      <span className="bubble -left-24 top-20 -z-10 h-80 w-80 bg-navy-700/40" aria-hidden="true" />
      <span className="bubble -right-16 bottom-10 -z-10 h-64 w-64 bg-gold-400/20" aria-hidden="true" />

      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="moments-heading" className="text-[clamp(2rem,4.6vw,3.6rem)] font-light leading-[1.02] tracking-tight">
              little moments,
              <br />
              <strong className="font-extrabold uppercase text-gold-300">lifelong memories</strong>
            </h2>
            <span className="accent-rule mt-6" aria-hidden="true" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-white/80">
              Behind every smile is a child growing in confidence. These are real moments from GTIS school life: the
              friendships, the courage and the joy that families remember long after the school day ends.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:grid-rows-[15rem_15rem_auto]">
          {tiles.map((t, i) => {
            const slot = getSlot(t.slot);
            return (
              <Reveal as="li" key={t.slot} delay={i * 0.08} className={`group relative overflow-hidden rounded-[1.75rem] ${t.className}`}>
                {i === 0 ? (
                  <GlassLens className="absolute inset-0" restX={0.3} restY={0.38}>
                    <Photo slot={t.slot} showCaption={false} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
                  </GlassLens>
                ) : (
                  <>
                    <Photo
                      slot={t.slot}
                      showCaption={false}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
                  </>
                )}
                <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-navy-900 shadow-soft">
                  <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
                  {slot.caption}
                </span>
              </Reveal>
            );
          })}
          <Reveal as="li" delay={0.32} className="col-span-2 flex flex-col justify-between rounded-[1.75rem] bg-gold-400 p-8 text-navy-950 sm:p-10">
            <p className="text-[clamp(1.6rem,3vw,2.3rem)] font-light leading-[1.1]">
              every child is a <strong className="font-extrabold uppercase">treasure.</strong>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/gallery" variant="navy">
                See the gallery
              </ButtonLink>
              <Link href="/contact#visit" className="cta-link text-navy-950 hover:text-navy-800">
                Visit our school <span aria-hidden="true">›</span>
              </Link>
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-navy-950">{site.motto}</p>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
