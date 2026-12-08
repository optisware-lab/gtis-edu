import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { mapEmbedSrc, mapLinkHref, site, whatsappHref } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description:
    "Contact Golden Treasures International School, Community 1, Tema. Call +233 26 620 0616 or +233 30 393 7171, email treasures.school@gmail.com, or chat on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const cards = [
    {
      icon: Phone,
      title: "Call us",
      body: (
        <>
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="block text-lg font-semibold text-navy-900 hover:text-gold-700">
              {p.display}
            </a>
          ))}
        </>
      ),
    },
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      body: (
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="block text-lg font-semibold text-navy-900 hover:text-gold-700">
          Chat with us
          <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      body: (
        <a href={`mailto:${site.email}`} className="block text-base font-semibold text-navy-900 [overflow-wrap:anywhere] hover:text-gold-700">
          {site.email}
        </a>
      ),
    },
    {
      icon: Clock,
      title: "Opening hours",
      body: (
        <ul className="space-y-1 text-navy-900">
          {site.hours.map((h) => (
            <li key={h.days}>
              <span className="font-semibold">{h.days}:</span> {h.time}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We’d love to welcome you."
        intro="Call, message or visit us in Community 1, Tema. Our office is open six days a week."
        crumbs={[{ name: "Contact Us", path: "/contact" }]}
      />

      <section aria-label="Contact details" className="container-x -mt-10 relative z-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} className="rounded-[var(--radius-card)] bg-white p-7 shadow-lift ring-1 ring-navy-900/5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-400 text-navy-950">
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-muted">{c.title}</h2>
              <div className="mt-2">{c.body}</div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="visit" aria-labelledby="visit-heading" className="container-x scroll-mt-24 py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="visit-heading"
              eyebrow="Visit the school"
              title={
                <>
                  Find us in <Em>Community 1.</Em>
                </>
              }
            />
            <Reveal delay={0.1}>
              <address className="mt-8 flex gap-4 not-italic">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-gold-600" aria-hidden="true" />
                <span className="text-lg leading-relaxed text-navy-900">
                  {site.name}
                  <br />
                  {site.address.line1}, {site.address.line2}
                  <br />
                  <span className="text-muted">{site.address.landmark}</span>
                  <br />
                  {site.address.region}, {site.address.country}
                </span>
              </address>
              <a
                href={mapLinkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-900 px-6 font-semibold text-ivory-50 transition hover:bg-navy-800"
              >
                <Navigation className="h-4 w-4 text-gold-300" aria-hidden="true" /> Get directions
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
              <div className="mt-10 flex gap-3">
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="GTIS on Facebook (opens in a new tab)" className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/15 text-navy-900 transition hover:border-gold-500 hover:bg-gold-400">
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="GTIS on Instagram (opens in a new tab)" className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/15 text-navy-900 transition hover:border-gold-500 hover:bg-gold-400">
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7" delay={0.15}>
            <div className="overflow-hidden rounded-[var(--radius-card)] shadow-soft ring-1 ring-navy-900/5">
              <iframe
                title="Interactive map: Golden Treasures International School, Community 1, Tema"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[26rem] w-full lg:h-[32rem]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="message-heading" className="bg-ivory-100 py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="message-heading"
              eyebrow="Send a message"
              title={
                <>
                  How can we <Em>help?</Em>
                </>
              }
              intro="For admissions, please use the admissions enquiry form so we can route your request to the right person."
            />
          </div>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <EnquiryForm kind="contact" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
