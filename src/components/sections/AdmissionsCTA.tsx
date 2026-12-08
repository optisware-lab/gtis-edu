import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

/**
 * GIUC-style closing call to action: mixed-weight statement, three coloured
 * pills (Apply / Visit / Enquire), "Start your journey" and a photo band.
 */
export function AdmissionsCTA({
  lead = "give your child a",
  keyword = "golden start",
  text = "Take the first step towards an inspiring educational journey at Golden Treasures International School.",
}: {
  lead?: string;
  keyword?: string;
  text?: string;
  /** @deprecated kept for older call sites */
  title?: string;
}) {
  const pills = [
    { href: "/admissions", label: "Apply", cls: "bg-navy-800 text-white hover:bg-navy-900" },
    { href: "/contact#visit", label: "Visit", cls: "bg-teal-600 text-white hover:bg-teal-700" },
    { href: "/admissions#enquiry", label: "Enquire", cls: "bg-gold-400 text-navy-950 hover:bg-gold-300" },
  ];
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-white pt-24 sm:pt-28">
      <span className="bubble -left-10 top-10 h-32 w-32 bg-gold-300/50" aria-hidden="true" />
      <span className="bubble right-[6%] top-24 h-20 w-20 bg-navy-100" aria-hidden="true" />
      <Reveal className="container-x relative text-center">
        <h2 id="cta-heading" className="text-[clamp(2.2rem,6vw,4.6rem)] font-light leading-[1.02] tracking-tight text-navy-950">
          {lead} <strong className="font-extrabold lowercase text-navy-900">{keyword}</strong>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted">{text}</p>
        <ul className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {pills.map((p) => (
            <li key={p.label}>
              <Link
                href={p.href}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold shadow-soft transition hover:-translate-y-0.5 ${p.cls}`}
              >
                {p.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/admissions#enquiry"
          className="mt-8 inline-flex min-h-11 items-center border-b-2 border-gold-400 pb-1 text-sm font-extrabold uppercase tracking-[0.18em] text-navy-900 hover:text-navy-800"
        >
          Start your journey
        </Link>
      </Reveal>
      <div className="relative mt-14 h-56 sm:h-72 lg:h-96">
        <Photo slot="campus" showCaption={false} sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
