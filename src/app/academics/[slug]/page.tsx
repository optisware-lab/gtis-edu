import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { departments, getDepartment } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/academics/[slug]">) {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) return {};
  return pageMeta({
    title: `${d.name} in Tema`,
    description: `${d.name} at Golden Treasures International School, Tema, Ghana. ${d.tagline}`,
    path: `/academics/${d.slug}`,
  });
}

export default async function DepartmentPage({ params }: PageProps<"/academics/[slug]">) {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) notFound();
  const idx = departments.findIndex((x) => x.slug === d.slug);
  const next = departments[(idx + 1) % departments.length];

  return (
    <>
      <PageHero
        eyebrow={`Academics · ${d.kicker}`}
        title={d.name}
        intro={d.tagline}
        crumbs={[
          { name: "Academics", path: "/academics" },
          { name: d.name, path: `/academics/${d.slug}` },
        ]}
      />

      <section className="container-x py-24 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <h2 className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-tight text-navy-900">
              About our {d.name.toLowerCase()}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{d.summary}</p>
            {d.levels && d.levels.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-navy-900">Class levels</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {d.levels.map((l) => (
                    <li key={l} className="rounded-full bg-navy-100 px-3.5 py-1.5 text-sm font-semibold text-navy-900">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-gold-400/40 bg-gold-200/25 p-6">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
              <p className="leading-relaxed text-navy-900">{d.highlight}</p>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/admissions#enquiry">Enquire about {d.name}</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact the school
              </ButtonLink>
            </div>
          </Reveal>
          <ClipReveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:col-span-6 lg:aspect-auto">
            <Photo slot={d.photoKey} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
          </ClipReveal>
        </div>
      </section>

      <section aria-labelledby="focus-heading" className="bg-ivory-100 py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Areas of focus</p>
            <h2 id="focus-heading" className="mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-tight text-navy-900">
              What learning looks like in {d.name}
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-navy-900/10 sm:grid-cols-2">
            {d.focus.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 2) * 0.1} className="bg-ivory-50 p-9">
                <span className="text-sm font-extrabold text-navy-800">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl font-medium text-navy-900">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
              </Reveal>
            ))}
          </ul>
          <nav aria-label="Other departments" className="mt-14 flex flex-wrap items-center justify-between gap-4">
            <Link href="/academics" className="group inline-flex items-center gap-2 font-semibold text-navy-900">
              <ArrowLeft className="h-4 w-4 text-gold-600 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              All academics
            </Link>
            <Link href={`/academics/${next.slug}`} className="group inline-flex items-center gap-2 font-semibold text-navy-900">
              Next: {next.name}
              <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>

      <AdmissionsCTA />
    </>
  );
}
