"use client";

import { useState } from "react";
import { FacebookIcon } from "@/components/ui/icons";
import site from "@content/site.json";

/**
 * Official Facebook Page Plugin, loaded only after the visitor opts in, so no
 * third-party content or cookies are loaded by default.
 */
export function FacebookFeed() {
  const [load, setLoad] = useState(false);
  const src = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(site.social.facebook)}&tabs=timeline&width=500&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft ring-1 ring-navy-900/5">
      <div className="flex items-center gap-3 border-b border-navy-900/10 p-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#1877f2] text-white">
          <FacebookIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="font-semibold text-navy-900">Latest from our Facebook page</p>
          <p className="text-sm text-muted">Event photos and announcements</p>
        </div>
      </div>
      {load ? (
        <iframe
          title="Golden Treasures International School Facebook page"
          src={src}
          className="h-[640px] w-full"
          loading="lazy"
          allow="encrypted-media"
        />
      ) : (
        <div className="kente-weave flex h-[22rem] flex-col items-center justify-center gap-4 bg-navy-900 p-8 text-center text-ivory-50">
          <p className="max-w-xs leading-relaxed text-ivory-100/85">
            Load our Facebook timeline here. Facebook may set cookies when it loads.
          </p>
          <button
            type="button"
            onClick={() => setLoad(true)}
            className="inline-flex min-h-12 items-center rounded-full bg-gold-400 px-6 font-semibold text-navy-950 hover:bg-gold-300"
          >
            Show Facebook posts
          </button>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-200 underline underline-offset-4">
            Or open Facebook in a new tab
          </a>
        </div>
      )}
    </div>
  );
}
