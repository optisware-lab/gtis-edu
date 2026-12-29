import { PageHero } from "@/components/sections/PageHero";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { PanPhoto } from "@/components/effects/PanPhoto";
import { Photo } from "@/components/ui/Photo";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { iconMap } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/Button";
import { activities, getSlot, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Student Life: Events, Culture & Activities",
  description:
    "Excursions, Yellow Day, Professional Day, Traditional Day, Fruit Day, the School Anniversary, Open Day, graduation and inter-school quizzes at Golden Treasures International School, Tema.",
  path: "/student-life",
});

const pillars = [
  { title: "Excursions & adventure", text: "Field trips and outdoor challenges that build curiosity, courage and teamwork.", keys: ["excursions", "adventure"] },
  { title: "Culture & school spirit", text: "Pride in Ghanaian heritage, Yellow Day and fun days that bring the whole school together.", keys: ["traditional-day", "yellow-day", "fun-days"] },
  { title: "Learning experiences", text: "Professional Day, Fruit Day and quizzes that link classroom topics to the real world.", keys: ["career-day", "fruit-day", "quizzes"] },
  { title: "Milestones & community", text: "Graduation, the School Anniversary, Open Day and community activities that celebrate growth and partnership.", keys: ["graduation", "anniversary", "open-day", "community"] },
];

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Student life"
        title="More than lessons."
        intro="At GTIS, children learn through celebration, curiosity and community. These are some of the days that make our school year special."
        crumbs={[{ name: "Student Life", path: "/student-life" }]}
      />

      <section aria-label="Areas of student life" className="container-x py-20">
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-navy-900/10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-ivory-50 p-8">
              <span className="text-sm font-extrabold text-navy-800">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 text-2xl font-medium text-navy-900">{p.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="events-heading" className="container-x pb-24 sm:pb-32">
        <SectionHeading
          id="events-heading"
          eyebrow="Highlights of the GTIS year"
          title={
            <>
              Days to <Em>celebrate.</Em>
            </>
          }
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          {activities.map((a, i) => {
            const photo = getSlot(a.photoKey);
            // Portrait photos would lose most of their height in a wide frame, so they pan instead.
            const tall = Boolean(photo.src && photo.width && photo.height && photo.height >= photo.width);
            const Icon = iconMap[a.icon] ?? iconMap.sparkles;
            return (
              <article id={a.key} key={a.key} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <ClipReveal className={`relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  {tall ? (
                    <PanPhoto slot={a.photoKey} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full" />
                  ) : (
                    <Photo slot={a.photoKey} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full" />
                  )}
                </ClipReveal>
                <Reveal className="lg:col-span-5" delay={0.1}>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-300">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">{a.kicker}</p>
                  <h3 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-navy-900">{a.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{a.text}</p>
                  {a.key === "graduation" && (
                    <div className="mt-7">
                      <ButtonLink href="/news/16th-graduation-speech-and-prize-giving-day-2025" variant="outline">
                        Read about the 2025 graduation
                      </ButtonLink>
                    </div>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-x flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl font-display text-[clamp(1.6rem,3vw,2.3rem)] leading-snug text-navy-900">
            See the latest photos and event dates on our social pages.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={site.social.facebook} variant="navy">
              GTIS on Facebook
            </ButtonLink>
            <ButtonLink href={site.social.instagram} variant="outline">
              GTIS on Instagram
            </ButtonLink>
          </div>
        </div>
      </section>

      <AdmissionsCTA />
    </>
  );
}
