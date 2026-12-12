import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { SplitHeadline, Reveal } from "@/components/ui/Reveal";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-[radial-gradient(80%_120%_at_85%_0%,#1a8fd6_0%,#0866a3_50%,#05456f_100%)] text-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <span className="bubble -right-16 -top-16 -z-10 h-72 w-72 bg-white/10" aria-hidden="true" />
      <span className="bubble bottom-8 right-[22%] -z-10 h-16 w-16 bg-gold-400/40" aria-hidden="true" />
      <span className="bubble -bottom-24 -left-10 -z-10 h-56 w-56 bg-gold-400/15" aria-hidden="true" />
      <div className="container-x relative pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-gold-300">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-white">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-gold-300">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-10 max-w-4xl sm:mt-14">
          <Reveal y={12}>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <h1 className="mt-4 text-[clamp(2rem,5.2vw,3.9rem)] font-extrabold uppercase leading-[1.02] tracking-tight">
            <SplitHeadline text={title} delay={0.1} />
          </h1>
          {intro && (
            <Reveal delay={0.35}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85">{intro}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.45}>{children}</Reveal>}
        </div>
      </div>
      <div className="brand-stripe absolute inset-x-0 bottom-0 h-1.5" aria-hidden="true" />
    </section>
  );
}

