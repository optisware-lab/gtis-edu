import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { departments, mapEmbedSrc, mapLinkHref, site, whatsappHref } from "@/lib/content";
import { mainNav } from "./nav";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-white text-ink" aria-labelledby="footer-heading">
      <div className="brand-stripe h-1.5" aria-hidden="true" />
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block rounded-lg" aria-label="GTIS home">
            <Logo tone="dark" size={68} />
          </Link>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-gold-700">{site.motto}</p>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted">
            A caring Preschool, Primary and Junior High School in Community 1, Tema, where every child is treasured and
            grows in integrity and excellence. Established September 2006.
          </p>
          <div className="mt-6 flex gap-2.5">
            {[
              { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: whatsappHref(), label: "WhatsApp", Icon: WhatsAppIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GTIS on ${label} (opens in a new tab)`}
                className="grid h-11 w-11 place-items-center rounded-full bg-navy-100 text-navy-900 transition hover:-translate-y-0.5 hover:bg-navy-900 hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <address className="mt-7 space-y-3 text-[0.95rem] not-italic text-muted">
            <a href={mapLinkHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-navy-900">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
              <span>
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.landmark}
                <span className="sr-only"> (open in Google Maps, new tab)</span>
              </span>
            </a>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-3 hover:text-navy-900">
                <Phone className="h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
                {p.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-navy-900">
              <Mail className="h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
              {site.email}
            </a>
          </address>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900">Quick links</h3>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {mainNav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-underline text-muted hover:text-navy-900">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="link-underline text-muted hover:text-navy-900">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900">Departments</h3>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {departments.map((d) => (
              <li key={d.slug}>
                <Link href={`/academics/${d.slug}`} className="link-underline text-muted hover:text-navy-900">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-9 text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900">Opening hours</h3>
          <ul className="mt-5 space-y-2 text-sm text-muted">
            {site.hours.map((h) => (
              <li key={h.days} className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy-800" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-ink">{h.days}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900">Find us</h3>
          <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-ivory-200">
            <iframe
              title="Map showing Golden Treasures International School, Tema"
              src={mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full"
            />
          </div>
        </div>
      </div>

      <div className="bg-navy-900 text-white">
        <div className="container-x flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-5 text-white/85">
            <li>
              <Link href="/privacy" className="hover:text-gold-300">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold-300">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/credits" className="hover:text-gold-300">
                Photo credits
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-gold-300">
                Site map
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
