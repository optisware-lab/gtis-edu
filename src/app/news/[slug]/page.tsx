import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ExternalLink, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { NewsCard } from "@/components/sections/NewsCard";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { Photo } from "@/components/ui/Photo";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { formatDate, getNews, getNewsItem, site, siteUrl } from "@/lib/content";
import { JsonLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNews().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) return {};
  return {
    ...pageMeta({ title: item.title, description: item.excerpt, path: `/news/${item.slug}` }),
    openGraph: {
      type: "article",
      title: item.title,
      description: item.excerpt,
      url: `/news/${item.slug}`,
      publishedTime: item.date,
      siteName: site.name,
    },
  };
}

export default async function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) notFound();
  const others = getNews().filter((n) => n.slug !== item.slug).slice(0, 3);

  const ld =
    item.type === "event"
      ? {
          "@context": "https://schema.org",
          "@type": "Event",
          name: item.title,
          startDate: item.date,
          description: item.excerpt,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: item.venue ?? site.name, address: `${site.address.line1}, ${site.address.line2}, Ghana` },
          organizer: { "@id": `${siteUrl}/#school` },
        }
      : {
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: item.title,
          datePublished: item.date,
          description: item.excerpt,
          publisher: { "@id": `${siteUrl}/#school` },
          mainEntityOfPage: `${siteUrl}/news/${item.slug}`,
          ...(item.source ? { isBasedOn: item.source.url } : {}),
        };

  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        eyebrow={item.category}
        title={item.title}
        crumbs={[
          { name: "News & Events", path: "/news" },
          { name: item.title, path: `/news/${item.slug}` },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-5 text-ivory-100/75">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <time dateTime={item.date}>{formatDate(item.date)}</time>
            {item.time ? ` · ${item.time}` : ""}
          </span>
          {item.venue && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-300" aria-hidden="true" /> {item.venue}
            </span>
          )}
        </div>
      </PageHero>

      <article className="container-x py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <ClipReveal className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)]">
            <Photo slot={item.photoKey ?? "graduation"} priority sizes="(min-width: 768px) 768px, 100vw" className="h-full w-full" />
          </ClipReveal>
          <Reveal className="mt-12">
            <p className="font-display text-[1.6rem] leading-snug text-navy-900">{item.excerpt}</p>
            <div className="prose-gtis mt-8">
              {item.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {item.source && (
              <aside className="mt-12 rounded-2xl border border-gold-400/40 bg-gold-200/25 p-6">
                <p className="text-sm leading-relaxed text-navy-900">
                  This story is based on coverage by the <strong>{item.source.name}</strong>
                  {item.source.author ? `, written by ${item.source.author}` : ""}.
                </p>
                <a
                  href={item.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700"
                >
                  Read the original report <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </aside>
            )}
            <Link href="/news" className="group mt-12 inline-flex items-center gap-2 font-semibold text-navy-900">
              <ArrowLeft className="h-4 w-4 text-gold-600 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              All news & events
            </Link>
          </Reveal>
        </div>
      </article>

      {others.length > 0 && (
        <section aria-labelledby="more-heading" className="bg-ivory-100 py-20">
          <div className="container-x">
            <h2 id="more-heading" className="text-3xl font-medium text-navy-900">
              More news
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {others.map((n) => (
                <li key={n.slug}>
                  <NewsCard item={n} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <AdmissionsCTA />
    </>
  );
}
