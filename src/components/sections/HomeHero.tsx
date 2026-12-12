"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { getSlot, logo } from "@/lib/content";
import { IllustrativeBadge } from "@/components/ui/Photo";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Full-bleed hero in the GIUC pattern: big centred mixed-weight tagline. */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const hero = getSlot("hero");
  const l = logo as { src: string | null };

  const line = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease: EASE },
  });

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="relative isolate flex min-h-[calc(100svh-7.5rem)] items-center overflow-hidden bg-navy-900 text-white">
      {/* Background: approved photo, or brand gradient with crest watermark */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        {hero.src ? (
          <>
            <Image
              src={hero.src}
              alt=""
              fill
              priority
              sizes="100vw"
              quality={80}
              className="animate-kenburns object-cover object-[center_35%] motion-reduce:animate-none"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,47,79,0.55)_0%,rgba(5,47,79,0.45)_50%,rgba(5,47,79,0.8)_100%)]" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_10%,#1a8fd6_0%,#0866a3_45%,#052f4f_100%)]">
            {l.src && (
              <Image
                src={l.src}
                alt=""
                width={900}
                height={868}
                priority
                className="absolute left-1/2 top-1/2 w-[min(110vw,58rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.07] mix-blend-luminosity"
              />
            )}
          </div>
        )}
      </motion.div>

      {/* Floating bubbles */}
      <span className="bubble animate-float-slow -left-16 top-24 h-56 w-56 bg-gold-400/25" aria-hidden="true" />
      <span className="bubble animate-float right-[8%] top-[18%] h-24 w-24 bg-white/15" aria-hidden="true" />
      <span className="bubble animate-float-slow bottom-16 right-[-3rem] h-72 w-72 bg-navy-600/30" aria-hidden="true" />
      <span className="bubble animate-float bottom-[22%] left-[12%] h-10 w-10 bg-gold-300/60" aria-hidden="true" />

      <motion.div style={{ y: textY }} className="container-x relative py-20 text-center">
        <motion.p {...line(0)} className="text-xs font-bold uppercase tracking-[0.3em] text-gold-300 sm:text-sm">
          Golden Treasures International School · Tema
        </motion.p>
        <h1 id="hero-heading" className="mt-6 leading-[0.92]">
          <motion.span {...line(0.1)} className="block text-[clamp(2.4rem,7vw,5.5rem)] font-light italic lowercase tracking-tight">
            every child is a
          </motion.span>{" "}
          <motion.span {...line(0.25)} className="block text-[clamp(3.4rem,13vw,10.5rem)] font-extrabold lowercase tracking-[-0.045em]">
            treasure
          </motion.span>{" "}
          <motion.span {...line(0.4)} className="block text-[clamp(2.4rem,7vw,5.5rem)] font-light italic lowercase tracking-tight">
            here
          </motion.span>
        </h1>
        <motion.p {...line(0.55)} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
          At Golden Treasures International School, we nurture curious minds, develop confident learners, and inspire
          every child to reach their full potential.
        </motion.p>
        <motion.div {...line(0.7)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/about">Explore Our School</ButtonLink>
          <ButtonLink href="/admissions#enquiry" variant="outline-light">
            Admissions Enquiry
          </ButtonLink>
        </motion.div>
      </motion.div>

      {hero.src && hero.credit && <IllustrativeBadge className="bottom-6 left-4 sm:left-6" />}

      <a
        href="#intro"
        aria-label="Scroll to content"
        className="absolute bottom-6 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/40 text-white/80 transition hover:bg-white/10"
      >
        <ChevronDown className="h-5 w-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </a>
    </section>
  );
}
