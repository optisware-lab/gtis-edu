import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { site, testimonials } from "@/lib/content";

/**
 * Shows only testimonials the school has approved (content/testimonials.json).
 * With none approved yet, it invites families to share their story instead of
 * displaying invented quotes.
 */
export function Testimonials() {
  return (
    <section aria-labelledby="voices-heading" className="bg-ivory-100 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="voices-heading"
          eyebrow="Family voices"
          title={
            <>
              What our <Em>families</Em> say
            </>
          }
          align="center"
        />
        {testimonials.length > 0 ? (
          <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.1}>
                <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-8 shadow-soft ring-1 ring-navy-900/5">
                  <Quote className="h-8 w-8 text-gold-500" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-navy-900">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold text-navy-900">{t.name}</span>
                    <span className="text-muted">{t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto mt-14 max-w-3xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-gold-400/40 bg-white p-10 text-center shadow-soft sm:p-14">
              <Quote className="mx-auto h-10 w-10 text-gold-500" aria-hidden="true" />
              <p className="mt-6 font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-snug text-navy-900">
                Are you a GTIS parent, pupil or alumnus? We would love to share your story.
              </p>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
                Send us a few words about your experience at Golden Treasures. With your permission, we will feature it
                here.
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("My GTIS story")}`}
                className="mt-8 inline-flex min-h-12 items-center rounded-full bg-navy-900 px-6 font-semibold text-ivory-50 transition hover:bg-navy-800"
              >
                Share your story
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
