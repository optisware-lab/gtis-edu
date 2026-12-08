import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/components/layout/nav";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-navy-900 text-ivory-50">
      <div className="kente-weave absolute inset-0 -z-10 opacity-40" />
      <div className="container-x flex min-h-[70vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,7vw,5rem)] font-light leading-[1]">
          this treasure is <strong className="font-extrabold uppercase text-gold-300">hidden</strong>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory-100/75">
          The page you are looking for may have moved or no longer exists. Try one of these instead:
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {mainNav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-sm hover:border-gold-300 hover:text-gold-200">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
        </div>
      </div>
    </section>
  );
}
