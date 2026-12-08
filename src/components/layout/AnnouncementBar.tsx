"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { site } from "@/lib/content";

// Dismissal is remembered per announcement text (for this browser session), so a new notice shows again.
const KEY = `gtis-announcement:${site.announcement.text}`;
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getDismissed = () => sessionStorage.getItem(KEY) === "1";
const dismiss = () => {
  sessionStorage.setItem(KEY, "1");
  listeners.forEach((l) => l());
};

export function AnnouncementBar() {
  const a = site.announcement;
  const hidden = useSyncExternalStore(subscribe, getDismissed, () => false);

  if (!a.enabled || hidden) return null;

  return (
    <div className="relative z-30 bg-navy-950 text-ivory-100">
      <div className="container-x flex min-h-10 items-center justify-center gap-3 py-2 pr-10 text-center text-[0.82rem] sm:text-sm">
        <span className="hidden rounded-full border border-gold-400/50 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-300 sm:inline">
          {a.label}
        </span>
        <p>
          {a.text}{" "}
          {a.href && (
            <Link href={a.href} className="link-underline font-semibold text-gold-300 hover:text-gold-200">
              {a.linkText}
            </Link>
          )}
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-ivory-100/70 hover:bg-white/10 hover:text-ivory-50"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
