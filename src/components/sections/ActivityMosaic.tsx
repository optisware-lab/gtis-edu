import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { activities } from "@/lib/content";

/** Editorial mosaic of GTIS activities. Spans vary to avoid a uniform grid. */
const spans = [
  "md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto",
  "md:col-span-5 aspect-[4/3]",
  "md:col-span-5 aspect-[4/3]",
  "md:col-span-4 aspect-[4/3]",
  "md:col-span-4 aspect-[4/3]",
  "md:col-span-4 aspect-[4/3]",
];

export function ActivityMosaic() {
  return (
    <ul className="grid gap-4 md:auto-rows-[minmax(0,1fr)] md:grid-cols-12 lg:gap-5">
      {activities.map((a, i) => (
        <Reveal as="li" key={a.key} delay={(i % 3) * 0.1} className={`group relative overflow-hidden rounded-[var(--radius-card)] ${spans[i]}`}>
          <Photo
            slot={a.photoKey}
            showCaption={false}
            sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold-300">{a.kicker}</p>
            <h3 className={`mt-2 font-medium text-ivory-50 ${i === 0 ? "text-[clamp(1.9rem,3.4vw,2.8rem)]" : "text-2xl"}`}>{a.title}</h3>
            <p
              className={`mt-2 max-w-md text-sm leading-relaxed text-ivory-100/80 ${
                i === 0 ? "" : "md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:group-hover:max-h-32 md:group-hover:opacity-100"
              }`}
            >
              {a.text}
            </p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
