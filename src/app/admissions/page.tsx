import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Plus } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Em } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/icons";
import { departments, fullAddress, site, whatsappHref } from "@/lib/content";
import { JsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Admissions: Enquire Today",
  description:
    "Admissions enquiries for Preschool, Primary and Junior High School at Golden Treasures International School, Tema. Send an enquiry online or call +233 26 620 0616.",
  path: "/admissions",
});

const steps = [
  { title: "Send an enquiry", text: "Complete the form below, call us, or message us on WhatsApp. Tell us your child’s age and current class." },
  { title: "Talk with our admissions office", text: "We will contact you to answer your questions and explain the requirements for your child’s class." },
  { title: "Visit the school", text: "Arrange a visit during opening hours to see GTIS, meet our team and get a feel for school life." },
  { title: "Complete admission", text: "Our office will guide you through the remaining steps to welcome your child to the GTIS family." },
];

const faqs = [
  {
    q: "Which classes does GTIS offer?",
    a: "GTIS has three departments: Preschool (early childhood), Primary School and Junior High School, so children can complete their basic education with us.",
  },
  {
    q: "Where is the school located?",
    a: `We are at ${fullAddress}, ${site.address.landmark.toLowerCase()}.`,
  },
  {
    q: "When can I visit or call the school?",
    a: `Our office is open ${site.hours[0].days}, ${site.hours[0].time}, and ${site.hours[1].days}, ${site.hours[1].time}. Call ${site.phones[0].display} or ${site.phones[1].display} to arrange a visit.`,
  },
  {
    q: "What are the school fees?",
    a: "Fee information depends on your child’s class. Please send an enquiry or call our admissions office and we will share the current details with you.",
  },
  {
    q: "Can my child join during the school year?",
    a: "Please contact our admissions office. We will let you know about availability in your child’s class and the next steps.",
  },
  {
    q: "What documents will I need?",
    a: "Our admissions office will confirm exactly what is needed for your child’s class when you get in touch.",
  },
];

export default function AdmissionsPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={faqLd} />
      <PageHero
        eyebrow="Admissions"
        title="Begin your child’s golden journey."
        intro="We welcome enquiries for Preschool, Primary and Junior High School. Our admissions office will be glad to guide you through every step."
        crumbs={[{ name: "Admissions", path: "/admissions" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          {departments.map((d) => (
            <Link
              key={d.slug}
              href={`/academics/${d.slug}`}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-ivory-100/85 transition hover:border-gold-300 hover:text-gold-200"
            >
              {d.name}
            </Link>
          ))}
        </div>
      </PageHero>

      {/* Process */}
      <section aria-labelledby="process-heading" className="container-x py-24 sm:py-28">
        <SectionHeading
          id="process-heading"
          eyebrow="How admission works"
          title={
            <>
              Four simple <Em>steps.</Em>
            </>
          }
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="relative rounded-[var(--radius-card)] bg-white p-8 shadow-soft ring-1 ring-navy-900/5">
              <span className="text-6xl font-extrabold leading-none text-gold-400">{i + 1}</span>
              <h3 className="mt-5 text-xl font-medium text-navy-900">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Form */}
      <section id="enquiry" aria-labelledby="enquiry-heading" className="scroll-mt-28 bg-ivory-100 py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="enquiry-heading"
              eyebrow="Admissions enquiry"
              title={
                <>
                  We would love to <Em>hear from you.</Em>
                </>
              }
              intro="Send your enquiry and our admissions office will respond as soon as possible."
            />
            <Reveal delay={0.15} className="mt-10 space-y-5 rounded-[var(--radius-card)] bg-navy-900 p-8 text-ivory-50">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">Prefer to talk?</p>
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-3 hover:text-gold-200">
                  <Phone className="h-5 w-5 text-gold-400" aria-hidden="true" /> {p.display}
                </a>
              ))}
              <a href={whatsappHref("Hello GTIS, I would like to enquire about admissions.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold-200">
                <WhatsAppIcon className="h-5 w-5 text-gold-400" /> WhatsApp us
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-gold-200">
                <Mail className="h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" /> {site.email}
              </a>
              <p className="flex items-start gap-3 text-ivory-100/80">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                {site.address.line1}, {site.address.line2}
              </p>
              <p className="flex items-start gap-3 text-ivory-100/80">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                <span>
                  Mon–Fri {site.hours[0].time}
                  <br />
                  Sat {site.hours[1].time}
                </span>
              </p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <EnquiryForm kind="admissions" />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="container-x py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow="FAQs" title={<>Questions parents <Em>ask.</Em></>} />
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
              {faqs.map((f) => (
                <li key={f.q}>
                  <details className="group py-2 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-4 text-left font-display text-xl text-navy-900 sm:text-2xl">
                      {f.q}
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-navy-900/15 transition-transform duration-300 group-open:rotate-45 group-open:border-gold-500 group-open:bg-gold-400">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-6 pr-14 text-lg leading-relaxed text-muted">{f.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
