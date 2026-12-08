import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { formatDate, type NewsItem } from "@/lib/content";

export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  return (
    <article
      className={`group relative grid overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft ring-1 ring-navy-900/5 transition duration-500 hover:shadow-lift ${
        featured ? "lg:grid-cols-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]" : "aspect-[16/10]"}`}>
        <Photo
          slot={item.photoKey ?? "graduation"}
          showCaption={false}
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
      </div>
      <div className={`flex flex-col ${featured ? "p-8 sm:p-12" : "p-7"}`}>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <span className="rounded-full bg-gold-200/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            <time dateTime={item.date}>{formatDate(item.date)}</time>
          </span>
        </div>
        <h3 className={`mt-5 font-medium leading-tight text-navy-900 ${featured ? "text-[clamp(1.7rem,2.4vw,2.2rem)]" : "text-2xl"}`}>
          <Link href={`/news/${item.slug}`} className="after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{item.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-navy-900">
          Read the story
          <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
        {item.source && <p className="mt-3 text-xs text-muted">As reported by {item.source.name}</p>}
      </div>
    </article>
  );
}
