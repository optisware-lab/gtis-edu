import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Lightbulb, MessagesSquare, Palette, Shapes } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { SpotlightCard, SpotlightGroup } from "@/components/effects/Spotlight";
import { Photo } from "@/components/ui/Photo";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { departments, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Academics: Preschool, Primary & Junior High School",
  description:
    "Preschool, Primary and Junior High School at Golden Treasures International School, Tema. Explore our learning approach and academic departments.",
  path: "/academics",
});

/** The five principles of the GTIS "inclusive learning environment" (school profile brochure). */
const approach = [
  { icon: Shapes, title: "Every sense", text: "Children learn through all their senses: seeing, hearing, touching and moving as they explore." },
  { icon: Lightbulb, title: "Their own interests", text: "Teachers build learning together with children, starting from what makes them curious." },
  { icon: Compass, title: "Choice & independence", text: "Children make choices, play independently and learn to collaborate with others." },
  { icon: Palette, title: "Beautiful spaces", text: "Aesthetically appealing classrooms invite wonder, calm, joy and deep engagement." },
  { icon: MessagesSquare, title: "Reflection", text: "Children share their excitement and reflect on what they have learned through conversation." },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Learning that grows with your child."
        intro="Three departments, one continuous journey: from the first discoveries of preschool to the focused preparation of Junior High School."
        crumbs={[{ name: "Academics", path: "/academics" }]}
      />

      <section aria-label="Departments" className="container-x py-24 sm:py-32">
        <div className="space-y-24 sm:space-y-32">
          {departments.map((d, i) => (
            <article key={d.slug} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
              <ClipReveal className={`relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo slot={d.photoKey} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
              </ClipReveal>
              <Reveal className="lg:col-span-6" delay={0.1}>
                <p className="eyebrow">
                  0{i + 1} · {d.kicker}
                </p>
                <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,3.5rem)] font-medium leading-[1.04] text-navy-900">{d.name}</h2>
                <p className="mt-5 text-lg font-semibold text-gold-700">{d.tagline}</p>
                <p className="mt-5 text-lg leading-relaxed text-muted">{d.summary}</p>
                <Link
                  href={`/academics/${d.slug}`}
                  className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-900 px-6 font-semibold text-ivory-50 transition hover:bg-navy-800"
                >
                  Learn more about {d.name}
                  <ArrowRight className="h-4 w-4 text-gold-300 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="on-dark bg-navy-950 py-24 text-white sm:py-32">
        <div className="container-x">
          <SectionHeading
            id="approach-heading"
            eyebrow="Our learning approach"
            title={
              <>
                An inclusive <Em>learning environment.</Em>
              </>
            }
            intro="There are many different ways to be smart. Intelligence grows as children interact with their teachers, their materials and each other, so we design every space and routine to make those interactions rich."
            align="center"
            tone="light"
          />
          <SpotlightGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.1}>
                <SpotlightCard className="bg-[#083a60] p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-900 text-gold-300">
                    <a.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-medium text-white">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/80">{a.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.5}>
              <SpotlightCard className="bg-gold-400 p-8 text-navy-950">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-950 text-gold-300">
                  <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold uppercase">A caring teacher</h3>
                <p className="mt-3 leading-relaxed text-navy-950/85">
                  Children who feel secure and supported experiment, try new things and express their ideas. A caring,
                  responsive teacher makes that possible.
                </p>
              </SpotlightCard>
            </Reveal>
          </SpotlightGroup>
          <Reveal className="mx-auto mt-14 max-w-2xl text-center">
            <p className="leading-relaxed text-white/80">
              For curriculum, subjects and class details for your child’s age, please speak with our admissions office on{" "}
              <a href={`tel:${site.phones[0].tel}`} className="font-semibold text-white underline decoration-gold-500 underline-offset-4">
                {site.phones[0].display}
              </a>{" "}
              or{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-white underline decoration-gold-500 underline-offset-4">
                email us
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <AdmissionsCTA />
    </>
  );
}
