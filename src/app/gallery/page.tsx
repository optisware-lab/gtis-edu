import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getGallery, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photos of school life at Golden Treasures International School, Tema: graduation, Traditional Day, Career Day, Fruit Day and more.",
  path: "/gallery",
});

export default function GalleryPage() {
  const items = getGallery();
  const hasPhotos = items.some((i) => i.src);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments worth treasuring."
        intro="Celebrations, classrooms and milestones from life at Golden Treasures International School."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />
      <section aria-label="Photo gallery" className="container-x py-20 sm:py-24">
        {!hasPhotos && (
          <Reveal className="mb-12 flex flex-col gap-5 rounded-[var(--radius-card)] border border-gold-400/40 bg-gold-200/25 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-2xl leading-relaxed text-navy-900">
              Our photo collection is being prepared with the consent of GTIS families. In the meantime, see the latest
              pictures from school events on our social pages.
            </p>
            <div className="flex shrink-0 gap-3">
              <ButtonLink href={site.social.facebook} variant="navy" icon={false}>
                Facebook
              </ButtonLink>
              <ButtonLink href={site.social.instagram} variant="outline" icon={false}>
                Instagram
              </ButtonLink>
            </div>
          </Reveal>
        )}
        <Gallery items={items} />
      </section>
    </>
  );
}
