import { Phone } from "lucide-react";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, whatsappHref } from "@/lib/content";

/** GIUC-style floating quick actions on the right edge. */
export function WhatsAppFab() {
  const items = [
    { href: `tel:${site.phones[0].tel}`, label: `Call GTIS on ${site.phones[0].display}`, Icon: Phone, cls: "bg-navy-800", external: false },
    { href: whatsappHref(), label: "Chat with GTIS on WhatsApp (opens in a new tab)", Icon: WhatsAppIcon, cls: "bg-teal-600", external: true },
    { href: site.social.facebook, label: "GTIS on Facebook (opens in a new tab)", Icon: FacebookIcon, cls: "bg-gold-500 !text-navy-950", external: true },
  ];
  return (
    <ul className="fixed bottom-5 right-4 z-30 flex flex-col gap-2.5 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2">
      {items.map(({ href, label, Icon, cls, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`grid h-12 w-12 place-items-center rounded-full text-white shadow-lift transition hover:scale-110 ${cls}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
