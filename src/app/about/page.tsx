import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { GlobeSection } from "@/components/sections/GlobeSection";
import { Photo } from "@/components/ui/Photo";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { about, getNews, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "The story of Golden Treasures International School, Tema: founded in September 2006 by Mrs Rejoice Lawer, growing from early childhood education to primary and junior high school.",
  path: "/about",
});

const timeline = [
  {
    year: "2006",
    title: "A school is born",
    text: "Golden Treasures International School opens its doors on 18 September in Community 1, Tema, with a focus on early childhood development.",
  },
  {
    year: "Expansion",
    title: "Primary education",
    text: "As our first pupils grew, so did the school, extending into primary education so children could continue their journey at GTIS.",
  },
  {
    year: "Full pathway",
    title: "Junior High School",
    text: "The addition of Junior High School completed a full basic education pathway under one roof.",
  },
  {
    year: "2025",
    title: "16th Graduation, Speech & Prize Giving Day",
    text: "Twenty KG2 pupils graduate under the theme “Empowered by Excellence: Guided by Integrity”, an occasion covered by the Ghana News Agency.",
  },
];

const colours = [
  {
    name: "Golden yellow",
    meaning: "Treasure of the highest standard",
    text: "Yellow stands for the value we place on every child: the treasure of their parents and of the nation, to be prepared and nurtured.",
    swatch: "bg-gold-400",
    ink: "text-navy-950",
  },
  {
    name: "Dark red",
    meaning: "Nobility & leadership",
    text: "Red is the colour of fire, power and importance. At GTIS it speaks of the nobility and leadership we nurture in our future leaders.",
    swatch: "bg-crimson-700",
    ink: "text-white",
  },
  {
    name: "Dark blue",
    meaning: "Heavenly grace",
    text: "Blue carries the Biblical meaning of heavenly grace, reflecting the high standard of moral discipline, grounded in Biblical lessons, that we keep for young children.",
    swatch: "bg-navy-950",
    ink: "text-white",
  },
];

export default function AboutPage() {
  const grad = getNews().find((n) => n.source);
  return (
    <>
      <PageHero
        eyebrow="About GTIS"
        title="Nurturing treasures since 2006."
        intro="A Tema school built on a simple belief: every child is a treasure, worthy of excellent teaching, genuine care and the confidence to shine."
        crumbs={[{ name: "About Us", path: "/about" }]}
      />

      {/* Story */}
      <section aria-labelledby="story-heading" className="container-x py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading
              id="story-heading"
              eyebrow="Our story"
              title={
                <>
                  From an early years centre to a <Em>complete</Em> basic school.
                </>
              }
            />
          </div>
          <Reveal className="prose-gtis lg:col-span-7" delay={0.1}>
            <p>
              Golden Treasures International School was founded on 18 September 2006 by its Proprietor, Mrs Rejoice Lawer, inspired by Isaiah 45:3 and a
              desire to nurture children to meet the challenges of modern living. The school began with a focus on early childhood development, giving the youngest children of
              Tema a safe, warm and stimulating place to begin learning.
            </p>
            <p>
              As families placed their trust in the school, GTIS expanded to offer primary and then junior high
              education. Today children can move from their first day of preschool through to the end of Junior High
              School within one familiar community.
            </p>
            <p>
              Located at Site 4, Community 1, near Our Lady of Mercy Catholic Church, the school is part of the life of
              its neighbourhood, from cultural celebrations such as Traditional Day to community awareness activities.
            </p>
            <p>
              GTIS is registered with the Ghana Education Service. Its preschool curriculum blends the Ghana Education
              Service kindergarten programme with American early childhood approaches to Montessori standards, and its
              slogan sums up how families feel about it: “{site.slogan}”.
            </p>
            <p>
              The school is a registered limited liability company. Its directors are Mr George Lawer and Mrs Rejoice
              Lawer, both of Tema.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <ol className="relative mt-20 grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-[1.35rem] hidden h-px bg-gradient-to-r from-gold-500 via-gold-400/60 to-transparent md:block" aria-hidden="true" />
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 0.12} className="relative">
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-gold-500 bg-ivory-50 font-display text-sm text-gold-700">
                {i + 1}
              </span>
              <p className="mt-5 text-3xl font-extrabold text-navy-800">{t.year}</p>
              <h3 className="mt-2 text-xl font-medium text-navy-900">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Vision & mission */}
      <section aria-labelledby="vision-heading" className="on-dark grain relative isolate overflow-hidden bg-navy-900 py-24 text-ivory-50 sm:py-32">
        <div className="kente-weave absolute inset-0 -z-10 opacity-40" />
        <div className="container-x">
          <h2 id="vision-heading" className="sr-only">
            Vision and mission
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { label: "Our vision", text: about.vision },
              { label: "Our mission", text: about.mission },
            ].map((b, i) => (
              <Reveal key={b.label} delay={i * 0.12} className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-9 sm:p-12">
                <p className="eyebrow">{b.label}</p>
                <p className="mt-6 font-display text-[clamp(1.5rem,2.6vw,2.15rem)] leading-snug">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* School colours */}
      <section aria-labelledby="colours-heading" className="container-x pt-24 sm:pt-32">
        <SectionHeading
          id="colours-heading"
          eyebrow="Our colours"
          title={
            <>
              Colours with <Em>meaning.</Em>
            </>
          }
          intro="The official colours of Golden Treasures International School are golden yellow, dark red and dark blue. Each one carries a promise to our pupils."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {colours.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 0.1} className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft ring-1 ring-navy-900/5">
              <div className={`relative h-36 ${c.swatch}`}>
                <span className={`absolute bottom-4 left-6 text-xs font-bold uppercase tracking-[0.18em] ${c.ink}`}>{c.name}</span>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-extrabold uppercase tracking-tight text-navy-900">{c.meaning}</h3>
                <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] bg-navy-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <p className="text-[clamp(1.4rem,3vw,2.1rem)] font-light leading-tight">
            Golden Treasures… <strong className="font-extrabold uppercase text-gold-300">{site.slogan}!</strong>
          </p>
          <span className="brand-stripe h-2 w-24 rounded-full" aria-hidden="true" />
        </Reveal>
      </section>

      <GlobeSection />

      {/* Philosophy & values */}
      <section aria-labelledby="values-heading" className="container-x py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading
              id="values-heading"
              eyebrow="Educational philosophy"
              title={
                <>
                  Excellence, <Em>guided by integrity.</Em>
                </>
              }
              intro="We believe children learn best when they feel known and valued. We aim to grow the whole child: mind, character, creativity and sense of belonging."
            />
            <ClipReveal className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
              <Photo slot="campus" sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full" />
            </ClipReveal>
          </div>
          <ul className="lg:col-span-7">
            {about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="group grid grid-cols-[4rem_1fr] gap-4 border-b border-navy-900/10 py-8 first:pt-0">
                <span className="text-3xl font-extrabold text-navy-800">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl font-medium text-navy-900 transition-colors group-hover:text-gold-700">{v.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Proprietor */}
      <section aria-labelledby="proprietor-heading" className="bg-ivory-100 py-24 sm:py-32">
        <div className="container-x grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <SectionHeading id="proprietor-heading" eyebrow="Leadership" title={<>From our <Em>Proprietor</Em></>} />
            <Reveal delay={0.1} className="mt-8 rounded-[var(--radius-card)] bg-white p-7 shadow-soft">
              <p className="font-display text-2xl text-navy-900">{site.proprietor}</p>
              <p className="mt-1 text-sm text-muted">Founder & Proprietor, since September 2006</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" delay={0.15}>
            {about.proprietorWelcome ? (
              <div className="prose-gtis">
                <h3 className="mb-6 text-3xl font-medium text-navy-900">{about.proprietorWelcome.heading}</h3>
                {about.proprietorWelcome.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ) : (
              <figure className="relative rounded-[2rem] border border-gold-400/40 bg-white p-9 shadow-soft sm:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-700">At the 2025 graduation</p>
                <div className="prose-gtis mt-5">
                  <p className="!text-navy-900 font-display !text-[1.45rem] !leading-snug">
                    Speaking at the school’s 16th Graduation, Speech and Prize Giving Day, Mrs Lawer encouraged parents to
                    take a closer interest in every part of their children’s lives, from homework and friendships to the
                    everyday questions children ask.
                  </p>
                  <p>
                    She also called on government to recognise private schools as essential partners in national
                    education, deserving of equal support.
                  </p>
                </div>
                {grad?.source && (
                  <figcaption className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted">
                    Reported by
                    <a
                      href={grad.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700"
                    >
                      {grad.source.name}, July 2025 <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </figcaption>
                )}
              </figure>
            )}
          </Reveal>
        </div>
      </section>

      <AdmissionsCTA lead="become part of" keyword="our story" text="We would be delighted to welcome your family to Golden Treasures International School." />
    </>
  );
}
