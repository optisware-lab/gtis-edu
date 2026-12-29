import Link from "next/link";
import { CalendarDays, Check } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { DepartmentCards } from "@/components/sections/DepartmentCards";
import { ValuesSlider, type ValueSlide } from "@/components/sections/ValuesSlider";
import { LearnCarousel, type LearnSlide } from "@/components/sections/LearnCarousel";
import { CelebrationCircles, type CircleItem } from "@/components/sections/CelebrationCircles";
import { MomentsSection } from "@/components/sections/MomentsSection";
import { NewsCard } from "@/components/sections/NewsCard";
import { Testimonials } from "@/components/sections/Testimonials";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { AsciiShapes } from "@/components/effects/AsciiShapes";
import { NameMarquee } from "@/components/effects/NameMarquee";
import { MeshGradient } from "@/components/effects/PauseOffscreen";
import { WordReveal } from "@/components/effects/WordReveal";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { Em } from "@/components/ui/SectionHeading";
import { FacebookIcon } from "@/components/ui/icons";
import { activities, departments, formatDate, getNews, getUpcomingEvents, site, yearsSinceFounding } from "@/lib/content";

// Rebuild daily so "upcoming events" and the years counter stay current.
export const revalidate = 86400;

const values: ValueSlide[] = [
  {
    title: "Integrity",
    subtitle: "Honesty & principle",
    text: "We teach children to do what is right, in easy times and hard ones: to be truthful, fair and responsible, and to be proud of who they are and where they come from.",
    slot: "traditional-day",
    color: "#0a7abd",
  },
  {
    title: "Excellence",
    subtitle: "Effort & achievement",
    text: "We ask for each child’s best and celebrate it, in the classroom, on stage, in competition and at graduation, so that hard work becomes a habit for life.",
    slot: "graduate-portrait",
    color: "#c99600",
  },
  {
    title: "Care",
    subtitle: "Every child a treasure",
    text: "Each pupil is known, encouraged and supported to grow, in partnership with parents who stay closely involved in their children’s lives.",
    slot: "care",
    color: "#23864c",
  },
];

const learnSlides: LearnSlide[] = [
  { slot: "excursion", title: "Educational excursions", kicker: "Learning beyond the classroom" },
  { slot: "care", title: "Adventure, hand in hand", kicker: "Confidence & teamwork" },
  { slot: "trip-bus", title: "Off on a field trip", kicker: "Excursions" },
  { slot: "fun-day", title: "Fun days", kicker: "Joy & belonging" },
  { slot: "graduation-dance", title: "On stage", kicker: "Performances & confidence" },
];

const circles: CircleItem[] = [
  { key: "excursions", title: "Excursions", slot: "excursion", href: "/student-life#excursions" },
  { key: "storytime", title: "Learning together", slot: "welcome", href: "/about" },
  { key: "fun-days", title: "Fun days", slot: "fun-day", href: "/student-life#fun-days" },
  { key: "preschool", title: "Preschool", slot: "preschool", href: "/academics/preschool" },
  { key: "friendships", title: "Friendships", slot: "jhs", href: "/academics/junior-high" },
  { key: "adventure", title: "Adventure & play", slot: "adventure", href: "/student-life#adventure" },
];

const classNames = departments.flatMap((d) => (d.levels ?? [d.name]).map((label) => ({ label, href: `/academics/${d.slug}` })));
const eventNames = activities.map((a) => ({ label: a.title, href: `/student-life#${a.key}` }));

export default function HomePage() {
  const news = getNews();
  const upcoming = getUpcomingEvents();
  const years = yearsSinceFounding();
  const featured = news[0];

  return (
    <>
      <HomeHero />
      <HighlightsSection />

      {/* Intro + departments */}
      <section id="intro" aria-labelledby="intro-heading" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28">
        <div className="container-x relative">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 id="intro-heading" className="text-[clamp(1.9rem,4.4vw,3.2rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-navy-900">
                  Where excellence is guided by integrity
                </h2>
                <span className="accent-rule mt-5" aria-hidden="true" />
              </Reveal>
              <WordReveal
                className="mt-7 text-[clamp(1.35rem,2.3vw,1.85rem)] font-medium leading-snug text-ink"
                text="Since September 2006, Golden Treasures International School has offered a caring, values-driven education in Community 1, Tema. Children can begin in Preschool and grow with us through Primary to the end of Junior High School."
              />
            </div>
            <AsciiShapes className="lg:col-span-5" />
          </div>
          <div className="mt-14">
            <DepartmentCards />
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="relative overflow-hidden bg-ivory-100 py-24 sm:py-28">
        <span className="bubble -left-20 bottom-10 h-56 w-56 bg-gold-200" aria-hidden="true" />
        <span className="bubble right-[10%] top-12 h-16 w-16 bg-navy-600/30" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal className="max-w-3xl">
            <h2 id="values-heading" className="text-[clamp(1.9rem,4.4vw,3.2rem)] font-light leading-[1.05] tracking-tight text-navy-950">
              where values <Em>shape us</Em>
            </h2>
            <span className="accent-rule mt-5" aria-hidden="true" />
            <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
              <strong className="text-ink">Guided by our motto, {site.motto},</strong> GTIS helps every child grow in
              knowledge and in character, with a warm community around them.
            </p>
          </Reveal>
          <div className="mt-12">
            <ValuesSlider slides={values} />
          </div>
        </div>
      </section>

      {/* Learn by doing */}
      <section aria-labelledby="learn-heading" className="py-24 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <LearnCarousel slides={learnSlides} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <h2 id="learn-heading" className="text-[clamp(1.9rem,4.2vw,3rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-navy-900">
              Where we learn by doing
            </h2>
            <span className="accent-rule mt-5" aria-hidden="true" />
            <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
              Lessons come alive through experience. Excursions, adventure play and fun days sit alongside Traditional
              Day, Professional Day, Yellow Day and inter-school quizzes, giving children real reasons to explore, speak,
              create, compete and care.
            </p>
            <Link href="/academics" className="cta-link mt-7 text-gold-700 hover:text-navy-900">
              Discover how we learn <span aria-hidden="true">›</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Classes and events */}
      <section aria-label="Our classes and events" className="pb-20 sm:pb-24">
        <NameMarquee top={classNames} bottom={eventNames} />
      </section>

      {/* Celebrations */}
      <section aria-labelledby="celebrate-heading" className="relative overflow-hidden bg-ivory-100 py-24 sm:py-28">
        <div className="container-x">
          <CelebrationCircles items={circles} />
        </div>
      </section>

      {/* Numbers */}
      <section aria-labelledby="numbers-heading" className="on-dark relative isolate overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <MeshGradient />
        <div className="container-x relative">
          <Reveal className="text-center">
            <h2 id="numbers-heading" className="text-[clamp(1.8rem,4vw,2.8rem)] font-light leading-tight">
              our school <strong className="font-extrabold uppercase text-gold-300">in numbers</strong>
            </h2>
          </Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {[
              { value: 2006, from: 1980, suffix: "", label: "Year GTIS was founded" },
              { value: years, from: 0, suffix: "+", label: "Years educating children in Tema" },
              { value: 3, from: 0, suffix: "", label: "Departments: Preschool, Primary & JHS" },
              { value: 16, from: 0, suffix: "th", label: "Graduation ceremony, July 2025" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="px-4 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-[clamp(2.6rem,6vw,4.2rem)] font-extrabold leading-none">
                    <Counter value={s.value} from={s.from} />
                    <span className="text-gold-300">{s.suffix}</span>
                  </span>
                  <span aria-hidden="true" className="mx-auto mt-3 block max-w-[12rem] text-sm leading-snug text-white">
                    {s.label}
                  </span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <MomentsSection />

      {/* News & events */}
      <section aria-labelledby="news-heading" className="py-24 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <h2 id="news-heading" className="text-[clamp(1.9rem,4.2vw,3rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-navy-900">
                News & milestones
              </h2>
              <span className="accent-rule mt-5" aria-hidden="true" />
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted">
                Celebrations, achievements and announcements from the GTIS family.
              </p>
            </Reveal>
            <Reveal>
              <Link href="/news" className="cta-link text-gold-700 hover:text-navy-900">
                View all news <span aria-hidden="true">›</span>
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {featured && (
              <Reveal className="lg:col-span-8">
                <NewsCard item={featured} featured />
              </Reveal>
            )}
            <Reveal delay={0.15} className="lg:col-span-4">
              <aside aria-labelledby="upcoming-heading" className="flex h-full flex-col rounded-[var(--radius-card)] bg-navy-900 p-8 text-white">
                <h3 id="upcoming-heading" className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-gold-300">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" /> Upcoming events
                </h3>
                {upcoming.length > 0 ? (
                  <ul className="mt-6 divide-y divide-white/15">
                    {upcoming.slice(0, 4).map((e) => (
                      <li key={e.slug} className="py-4">
                        <Link href={`/news/${e.slug}`} className="group block">
                          <time dateTime={e.date} className="text-sm text-gold-300">
                            {formatDate(e.date)}
                          </time>
                          <p className="mt-1 text-lg font-semibold group-hover:text-gold-200">{e.title}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-6 flex flex-1 flex-col">
                    <p className="text-xl font-light leading-snug">
                      Our year is full of <strong className="font-extrabold">special days.</strong>
                    </p>
                    <ul className="mt-5 space-y-2.5 text-white/85">
                      {["Yellow Day", "Professional Day", "School Anniversary, 18 September", "Open Day", "Graduation"].map((x) => (
                        <li key={x} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 text-gold-400" aria-hidden="true" /> {x}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm leading-relaxed text-white/75">Dates are shared with families and on our Facebook page.</p>
                    <a
                      href={site.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-navy-900 transition hover:bg-gold-300"
                    >
                      <FacebookIcon className="h-5 w-5" /> Follow on Facebook
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                )}
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials />
      <AdmissionsCTA />
    </>
  );
}
