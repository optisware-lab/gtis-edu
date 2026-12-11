import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { getPhotoCredits } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Photo Credits",
    description: "Credits and licences for the illustrative photographs used on the Golden Treasures International School website.",
    path: "/credits",
  }),
  robots: { index: false },
};

export default function CreditsPage() {
  const credits = getPhotoCredits();

  return (
    <>
      <PageHero eyebrow="Photo credits" title="Photo credits." crumbs={[{ name: "Photo credits", path: "/credits" }]} />
      <section className="container-x py-20">
        <div className="mx-auto max-w-4xl">
          <p className="max-w-3xl text-lg leading-relaxed text-muted">
            Photographs marked <strong className="font-semibold text-navy-900">Illustrative photo</strong> show
            schools and children elsewhere in Ghana, not Golden Treasures International School or its pupils. They are
            used under free licences from Wikimedia Commons while the school prepares its own photographs.
          </p>

          {credits.length > 0 ? (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {credits.map(({ key, src, caption, credit }) => (
                <li key={key} className="flex gap-4 rounded-2xl bg-ivory-100 p-4">
                  <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                    <Image src={src} alt="" fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="min-w-0 text-sm leading-relaxed">
                    <p className="font-bold uppercase tracking-[0.06em] text-navy-900">{caption}</p>
                    <p className="mt-1 text-ink">
                      <a href={credit.source} className="underline decoration-gold-500 underline-offset-2 hover:text-navy-800">
                        {credit.title}
                      </a>
                    </p>
                    <p className="text-muted">
                      {credit.author ? `By ${credit.author}. ` : ""}
                      {credit.licenseUrl ? (
                        <a href={credit.licenseUrl} className="underline underline-offset-2 hover:text-navy-800">
                          {credit.license}
                        </a>
                      ) : (
                        credit.license
                      )}
                      . Resized and cropped.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 text-muted">All photographs on this website are the school&rsquo;s own.</p>
          )}
        </div>
      </section>
    </>
  );
}
