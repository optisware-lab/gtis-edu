import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { ParticleHeadline } from "@/components/effects/ParticleHeadline";
import { ButtonLink } from "@/components/ui/Button";
import { IllustrativeBadge } from "@/components/ui/Photo";
import { getSlot, logo } from "@/lib/content";

/**
 * Homepage hero. The photo keeps its own side (top on phones, right on wide
 * screens) and melts into the brand blue, so the headline never covers the faces.
 */
export function HomeHero() {
  const hero = getSlot("hero");

  return (
    <section
      aria-labelledby="hero-heading"
      className="on-dark relative isolate overflow-hidden bg-[linear-gradient(115deg,#052f4f_0%,#074a78_45%,#0866a3_100%)] text-white lg:flex lg:min-h-[min(calc(100svh-7.5rem),54rem)] lg:items-center"
    >
      <div className="hero-photo relative aspect-[8/7] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[61%]">
        {hero.src ? (
          <Image src={hero.src} alt={hero.alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 61vw, 100vw" quality={80} className="object-cover object-[center_52%]" />
        ) : (
          logo.src && <Image src={logo.src} alt="" fill preload sizes="60vw" className="object-contain opacity-10" />
        )}
        {hero.src && hero.credit && <IllustrativeBadge className="right-4 top-4" />}
      </div>

      <div className="container-x relative pb-20 pt-6 lg:py-24">
        <p className="hero-rise text-xs font-bold uppercase tracking-[0.2em] text-gold-300 sm:text-sm">Golden Treasures International School · Tema</p>
        <ParticleHeadline id="hero-heading" className="mt-5 w-fit" />
        <p className="hero-rise mt-7 max-w-[30rem] text-lg leading-relaxed text-white/90 [--d:0.12s]">
          At Golden Treasures International School, we nurture curious minds, develop confident learners, and inspire
          every child to reach their full potential.
        </p>
        <div className="hero-rise mt-9 flex flex-col gap-3 [--d:0.24s] sm:flex-row">
          <ButtonLink href="/about">Explore Our School</ButtonLink>
          <ButtonLink href="/admissions#enquiry" variant="outline-light">
            Admissions Enquiry
          </ButtonLink>
        </div>
      </div>

      <a
        href="#highlights"
        aria-label="Scroll to content"
        className="absolute bottom-5 left-1/2 hidden h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/50 bg-navy-950/50 text-white transition hover:bg-navy-950/80 lg:grid"
      >
        <ChevronDown className="h-5 w-5" aria-hidden="true" />
      </a>
    </section>
  );
}
