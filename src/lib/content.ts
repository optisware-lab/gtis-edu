import siteJson from "@content/site.json";
import departmentsJson from "@content/departments.json";
import newsJson from "@content/news.json";
import activitiesJson from "@content/activities.json";
import mediaJson from "@content/media.json";
import testimonialsJson from "@content/testimonials.json";
import aboutJson from "@content/about.json";

/* ------------------------------------------------------------------ types */

export type Site = typeof siteJson;

export type Department = {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  focus: { title: string; text: string }[];
  highlight: string;
  photoKey: string;
  /** Class levels in this department, e.g. Nursery I or Grade 1 */
  levels?: string[];
};

export type NewsItem = {
  slug: string;
  type: "news" | "event";
  title: string;
  date: string; // ISO date the article was published or the event takes place
  time?: string;
  venue?: string;
  category: string;
  excerpt: string;
  body: string[];
  source?: { name: string; url: string; author?: string };
  photoKey?: string;
};

export type Activity = {
  key: string;
  title: string;
  kicker: string;
  text: string;
  icon: string;
  photoKey: string;
};

/**
 * Set on a slot whose photo is a freely licensed stand-in (not a GTIS
 * photograph). The site labels such photos "Illustrative photo" and lists them
 * on /credits. Remove the credit when a real GTIS photo replaces it.
 */
export type PhotoCredit = { title: string; author: string; license: string; licenseUrl?: string | null; source: string };

export type MediaSlot = {
  src: string | null;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  credit?: PhotoCredit | null;
};

export type GalleryItem = { id: string; category: string; slot: string; src?: string | null; alt?: string; caption?: string };

export type Testimonial = { quote: string; name: string; role: string; approved: boolean };

/* ------------------------------------------------------------------ data */

export const site: Site = siteJson;
export const departments = departmentsJson.items as Department[];
export const activities = activitiesJson.items as Activity[];
export const about = aboutJson as {
  vision: string;
  mission: string;
  values: { title: string; text: string }[];
  proprietorWelcome: { heading: string; paragraphs: string[] } | null;
};

/** Only testimonials the school has explicitly approved are ever shown. */
export const testimonials = (testimonialsJson.items as Testimonial[]).filter((t) => t.approved);

const media = mediaJson as {
  logo: { src: string | null; alt: string };
  slots: Record<string, MediaSlot>;
  gallery: GalleryItem[];
};

export const logo = media.logo;

export function getSlot(key: string): MediaSlot {
  const slot = media.slots[key] ?? { src: null, alt: "", caption: "" };
  // The CMS can save an emptied credit as {}: only a credit with a source counts.
  return slot.credit?.source ? slot : { ...slot, credit: null };
}

/** Illustrative stand-in photos currently in use, for the credits page. */
export function getPhotoCredits() {
  return Object.keys(media.slots)
    .map((key) => [key, getSlot(key)] as const)
    .filter(([, s]) => s.src && s.credit)
    .map(([key, s]) => ({ key, src: s.src as string, caption: s.caption, credit: s.credit as PhotoCredit }));
}

export function getGallery() {
  return media.gallery.map((g) => {
    const slot = getSlot(g.slot);
    return {
      id: g.id,
      category: g.category,
      slotKey: g.slot,
      src: g.src ?? slot.src,
      alt: g.alt ?? slot.alt,
      caption: g.caption ?? slot.caption,
      illustrative: !g.src && Boolean(slot.credit),
    };
  });
}

export function getNews(): NewsItem[] {
  return [...(newsJson.items as NewsItem[])].sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsItem(slug: string) {
  return getNews().find((n) => n.slug === slug);
}

export function getUpcomingEvents(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return getNews()
    .filter((n) => n.type === "event" && n.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getDepartment(slug: string) {
  return departments.find((d) => d.slug === slug);
}

/* ------------------------------------------------------------------ helpers */

/**
 * Public address used for canonical links, the sitemap and link previews
 * (WhatsApp, Facebook). Order: NEXT_PUBLIC_SITE_URL if set, then the Vercel
 * production domain, then site.json. Set NEXT_PUBLIC_SITE_URL once the
 * school's own domain serves this site over working HTTPS.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  site.url
).replace(/\/$/, "");

export function yearsSinceFounding(now = new Date()) {
  const founded = new Date(site.founded);
  let years = now.getFullYear() - founded.getFullYear();
  const anniversaryPassed =
    now.getMonth() > founded.getMonth() ||
    (now.getMonth() === founded.getMonth() && now.getDate() >= founded.getDate());
  if (!anniversaryPassed) years -= 1;
  return years;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.country}`;

export const whatsappHref = (text = "Hello GTIS, I would like to make an enquiry.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`;
export const mapLinkHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
