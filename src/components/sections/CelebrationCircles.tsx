import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export type CircleItem = { key: string; title: string; slot: string; href: string };

/**
 * GIUC "where possibilities are endless" pattern: circular photos orbiting a
 * central statement. Desktop places circles absolutely; mobile uses a grid.
 */
const pos = [
  "xl:left-[2%] xl:top-[4%] xl:h-60 xl:w-60",
  "xl:left-[30%] xl:top-[-2%] xl:h-40 xl:w-40",
  "xl:right-[4%] xl:top-[0%] xl:h-56 xl:w-56",
  "xl:left-[6%] xl:bottom-[2%] xl:h-48 xl:w-48",
  "xl:left-[34%] xl:bottom-[-4%] xl:h-52 xl:w-52",
  "xl:right-[2%] xl:bottom-[4%] xl:h-64 xl:w-64",
];

export function CelebrationCircles({ items }: { items: CircleItem[] }) {
  return (
    <div className="relative xl:h-[44rem]">
      <Reveal className="relative z-10 mx-auto max-w-md text-center xl:absolute xl:left-1/2 xl:top-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2">
        <h2 id="celebrate-heading" className="text-[clamp(1.9rem,4vw,2.9rem)] font-light leading-[1.08] text-navy-950">
          where every day is
          <br />
          <strong className="font-extrabold uppercase text-navy-800">a celebration</strong>
        </h2>
        <p className="mt-5 leading-relaxed text-muted">
          At GTIS, learning lives beyond the classroom. Excursions, adventure, fun days and friendships build
          confidence, courage and a strong sense of belonging.
        </p>
        <Link href="/student-life" className="cta-link mt-6 justify-center text-gold-700">
          Explore student life <span aria-hidden="true">›</span>
        </Link>
      </Reveal>

      <ul className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:mx-auto lg:max-w-4xl xl:mt-0 xl:max-w-none">
        {items.slice(0, 6).map((a, i) => (
          <Reveal as="li" key={a.key} delay={(i % 3) * 0.1} className={`xl:absolute ${pos[i]}`}>
            <Link href={a.href} className="group relative block text-center">
              <span className="relative mx-auto block aspect-square w-full overflow-hidden rounded-full shadow-lift ring-4 ring-white transition duration-500 group-hover:scale-[1.04]">
                <Photo slot={a.slot} showCaption={false} badge={false} sizes="(min-width: 1024px) 16rem, 45vw" className="h-full w-full" />
              </span>
              <span className="mt-3 block text-sm font-bold uppercase tracking-[0.08em] text-navy-900 xl:sr-only">{a.title}</span>
              <span className="pointer-events-none absolute inset-0 hidden place-items-center rounded-full bg-navy-950/60 text-center text-sm font-extrabold uppercase text-white opacity-0 transition group-hover:opacity-100 xl:grid">
                {a.title}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
