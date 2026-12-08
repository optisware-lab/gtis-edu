import { CalendarDays } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { NewsCard } from "@/components/sections/NewsCard";
import { FacebookFeed } from "@/components/sections/FacebookFeed";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { activities, formatDate, getNews, getUpcomingEvents } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "News & Events",
  description: "News, announcements and events from Golden Treasures International School, Tema, including our graduation ceremonies.",
  path: "/news",
});

export default function NewsPage() {
  const news = getNews().filter((n) => n.type === "news");
  const upcoming = getUpcomingEvents();
  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        eyebrow="News & events"
        title="What’s happening at GTIS."
        intro="Stories, celebrations and announcements from our school community."
        crumbs={[{ name: "News & Events", path: "/news" }]}
      />

      <section aria-labelledby="latest-heading" className="container-x py-20 sm:py-24">
        <h2 id="latest-heading" className="sr-only">
          Latest news
        </h2>
        {featured && (
          <Reveal>
            <NewsCard item={featured} featured />
          </Reveal>
        )}
        {rest.length > 0 && (
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((n, i) => (
              <Reveal as="li" key={n.slug} delay={(i % 3) * 0.1}>
                <NewsCard item={n} />
              </Reveal>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="events-heading" className="bg-ivory-100 py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              id="events-heading"
              eyebrow="Events"
              title={
                <>
                  The GTIS <Em>calendar.</Em>
                </>
              }
            />
            {upcoming.length > 0 ? (
              <ul className="mt-10 space-y-4">
                {upcoming.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/news/${e.slug}`} className="group flex items-center gap-6 rounded-[var(--radius-card)] bg-white p-6 shadow-soft transition hover:shadow-lift">
                      <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-navy-900 text-center text-ivory-50">
                        <span>
                          <span className="block font-display text-3xl leading-none text-gold-300">{new Date(e.date).getUTCDate()}</span>
                          <span className="text-xs uppercase tracking-widest">
                            {new Date(e.date).toLocaleString("en-GB", { month: "short", timeZone: "UTC" })}
                          </span>
                        </span>
                      </span>
                      <span>
                        <span className="block font-display text-2xl text-navy-900 group-hover:text-gold-700">{e.title}</span>
                        <span className="mt-1 block text-sm text-muted">
                          {formatDate(e.date)}
                          {e.time ? ` · ${e.time}` : ""}
                          {e.venue ? ` · ${e.venue}` : ""}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <Reveal className="mt-10 rounded-[var(--radius-card)] bg-white p-8 shadow-soft">
                <p className="flex items-center gap-2 font-semibold text-navy-900">
                  <CalendarDays className="h-5 w-5 text-gold-600" aria-hidden="true" /> Upcoming dates
                </p>
                <p className="mt-3 leading-relaxed text-muted">
                  Dates for the coming term are shared with parents and posted on our Facebook page. Highlights of the
                  GTIS year include:
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {activities.map((a) => (
                    <li key={a.key}>
                      <Link
                        href={`/student-life#${a.key}`}
                        className="flex items-center justify-between rounded-xl border border-navy-900/10 px-4 py-3 font-medium text-navy-900 transition hover:border-gold-500 hover:bg-gold-200/30"
                      >
                        {a.title}
                        <span className="text-xs text-muted">{a.kicker}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <FacebookFeed />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
