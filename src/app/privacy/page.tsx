import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Notice",
  description: "How Golden Treasures International School uses the information you send through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy notice." crumbs={[{ name: "Privacy", path: "/privacy" }]} />
      <section className="container-x py-20">
        <div className="prose-gtis mx-auto max-w-3xl [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-navy-900">
          <p>
            This notice explains how {site.name} (“GTIS”, “we”) handles personal information sent through this
            website.
          </p>
          <h2>What we collect</h2>
          <p>
            When you send an admissions enquiry or a message, we receive the details you enter: your name, telephone
            number, email address, your child’s name and preferred department (for admissions), and your message.
          </p>
          <h2>How we use it</h2>
          <p>
            We use these details only to respond to your enquiry and, where relevant, to guide you through admission.
            Your message is delivered by email to the school’s office. We do not sell or share your information for
            marketing.
          </p>
          <h2>Photographs of children</h2>
          <p>
            We only publish photographs of pupils with the appropriate consent of their parents or guardians. If you
            would like an image removed, please contact us and we will act promptly.
          </p>
          <p>
            Photographs labelled “Illustrative photo” are not of GTIS pupils. They are freely licensed images of other
            Ghanaian schools, used until our own photographs are ready. See{" "}
            <Link href="/credits" className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4">
              photo credits
            </Link>
            .
          </p>
          <h2>Third-party services</h2>
          <p>
            Our contact page shows an embedded Google Map, and our News page can display our Facebook timeline if you
            choose to load it. These services may set their own cookies under their own privacy policies.
          </p>
          <h2>Contact</h2>
          <p>
            To ask about your information or request its deletion, email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4">
              {site.email}
            </a>{" "}
            or call {site.phones[0].display}.
          </p>
        </div>
      </section>
    </>
  );
}
