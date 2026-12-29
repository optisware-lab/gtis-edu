"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { ArrowRight, CalendarDays, GraduationCap, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, whatsappHref } from "@/lib/content";
import { mainNav } from "./nav";

const EASE = [0.16, 1, 0.3, 1] as const;

const utility = [
  { href: "/admissions", label: "Admissions", icon: GraduationCap },
  { href: "/news", label: "News & Events", icon: CalendarDays },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a,button"));
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40">
      <div
        className={`bg-navy-900 text-white transition-shadow duration-500 ${
          scrolled ? "shadow-[0_10px_30px_-12px_rgb(5_47_79/0.55)]" : ""
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[4.5rem]" : "h-[5.25rem]"}`}>
          <Link href="/" aria-label="Golden Treasures International School, home" className="shrink-0 rounded-lg">
            <Logo tone="light" size={scrolled ? 48 : 56} />
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <nav aria-label="Quick links" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {utility.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive(href) ? "page" : undefined}
                      className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white aria-[current=page]:text-gold-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="hidden items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-white/90 hover:bg-white/10 xl:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> {site.phones[0].display}
            </a>
            <Link
              href="/admissions#enquiry"
              className="ml-1 hidden min-h-11 items-center rounded-full bg-gold-400 px-5 text-sm font-semibold text-navy-950 transition hover:bg-gold-300 sm:inline-flex"
            >
              Apply Now
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              className="ml-1 grid h-12 w-12 place-items-center rounded-full bg-white text-navy-900 shadow-md transition hover:scale-105"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex"
          >
            {/* Left feature panel (desktop) */}
            <motion.div
              initial={reduce ? false : { x: "-8%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="relative hidden w-[38%] overflow-hidden bg-navy-950 lg:block"
            >
              <Photo slot="campus" showCaption={false} badge={false} sizes="40vw" className="absolute inset-0 h-full w-full opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-12 text-white">
                <p className="text-3xl font-light uppercase">
                  Every child is a <span className="font-extrabold">treasure</span>
                </p>
                <p className="mt-4 max-w-sm text-white/80">
                  Preschool, Primary and Junior High School in Community 1, Tema. {site.motto}.
                </p>
                <Link
                  href="/admissions"
                  onClick={() => setOpen(false)}
                  className="mt-6 inline-flex items-center gap-2 border-b-2 border-gold-400 pb-1 font-semibold"
                >
                  Explore Admissions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            {/* Right link panel */}
            <motion.div
              initial={reduce ? false : { x: "6%" }}
              animate={{ x: 0 }}
              exit={{ x: "6%" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative flex flex-1 flex-col overflow-y-auto bg-navy-900 text-white"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-12">
                <ul className="hidden gap-5 text-xs font-medium lowercase text-white/80 sm:flex">
                  {utility.map((u) => (
                    <li key={u.href}>
                      <Link href={u.href} onClick={() => setOpen(false)} className="hover:text-gold-300">
                        {u.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <span className="sm:hidden">
                  <Logo tone="light" size={44} />
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-navy-900 transition hover:rotate-90"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Main" className="flex-1 px-6 pb-10 sm:px-12 lg:px-20">
                <ul className="mt-4 lg:mt-10">
                  {mainNav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.04, duration: 0.6, ease: EASE }}
                      className="border-b border-white/15"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="group flex items-center justify-between py-3.5 text-[1.55rem] font-extrabold tracking-tight transition-colors hover:text-gold-300 aria-[current=page]:text-gold-300 sm:text-[1.9rem]"
                      >
                        {item.label}
                        <ArrowRight
                          className="h-5 w-5 -translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-10 grid gap-6 text-sm sm:grid-cols-2">
                  <div className="space-y-2 text-white/85">
                    {site.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-gold-300">
                        <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" /> {p.display}
                      </a>
                    ))}
                    <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-gold-300">
                      <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" /> {site.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-3 sm:justify-end">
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
                        className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-gold-400 hover:text-navy-950"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
                <Link
                  href="/admissions#enquiry"
                  onClick={() => setOpen(false)}
                  className="mt-8 inline-flex min-h-12 items-center rounded-full bg-gold-400 px-7 font-semibold text-navy-950 hover:bg-gold-300 sm:hidden"
                >
                  Apply Now
                </Link>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
