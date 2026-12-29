# Golden Treasures International School (GTIS) — Official Website

A mobile-first, animated, SEO-ready website for Golden Treasures International School, Community 1, Tema, Ghana.

**Stack:** Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Motion (Framer Motion) · Lucide icons · Decap CMS (git-based content editing) · Resend (enquiry email delivery).

---

## 1. Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values (see §4)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

Node.js 20.9 or later is required.

## 2. Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, welcome, departments, why GTIS, numbers, life at GTIS, news & events, testimonials, admissions CTA |
| `/about` | History, timeline, vision & mission, philosophy & values, proprietor |
| `/academics` and `/academics/[preschool\|primary\|junior-high]` | Departments and learning approach |
| `/admissions` | Process, enquiry form (`#enquiry`), FAQ (with FAQPage schema) |
| `/student-life` | Traditional Day, Career Day, Fruit Day, Graduation, quizzes, community |
| `/gallery` | Category filter, masonry layout, keyboard-accessible lightbox |
| `/news` and `/news/[slug]` | News articles and event details (NewsArticle / Event schema), opt-in Facebook timeline |
| `/contact` | Phone, WhatsApp, email, hours, Google Map, contact form |
| `/privacy` | Privacy notice for the forms and embeds |
| `/admin` | Decap CMS editor |
| `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `opengraph-image`, `icon.svg` | SEO and sharing |

### Animated effects

Small custom code, no animation library: engines in `src/effects`, React wrappers in `src/components/effects`, shared helpers in `src/lib/motion.ts`. Each engine downloads when it is within 300px of the screen, stops when off screen, and draws a still version under `prefers-reduced-motion`. The smoke that follows the pointer runs on desktop only, loads on the first pointer movement, and blends so that text keeps its contrast (`PALE` and `TINT` in `src/effects/fluid.ts`).

## 3. Content management

All editable content lives in `content/*.json` and is bundled at build time:

| File | What it controls |
| --- | --- |
| `site.json` | Announcement bar, contact details, phones, WhatsApp, email, opening hours, social links, map |
| `departments.json` | Preschool / Primary / JHS descriptions |
| `news.json` | News articles **and** events (`"type": "event"` with a future `date` appears in "Upcoming events") |
| `activities.json` | Student-life activities |
| `testimonials.json` | Testimonials — only items with `"approved": true` are shown |
| `about.json` | Vision, mission, values, proprietor welcome |
| `media.json` | Logo, every page photo slot, and the gallery |

### Editing with the CMS (`/admin`)

Decap CMS edits these files through GitHub and commits each change; the host redeploys automatically.

1. Push this project to a GitHub repository and set `repo: OWNER/REPO` in `public/admin/config.yml`.
2. Sign-in:
   - **Netlify hosting:** enable Netlify Identity + Git Gateway and change the backend to `git-gateway`; or
   - **Vercel / other hosting:** deploy a GitHub OAuth proxy (for example the `decap-cms-oauth` templates) and set `base_url` in `config.yml`.
3. Only people with write access to the repository (or invited Identity users) can edit. No credentials are stored in the frontend.
4. Local testing without sign-in: uncomment `local_backend: true`, run `npx decap-server`, then open `http://localhost:3000/admin`.

Admissions and contact enquiries are not stored on the website; they are delivered to the school inbox (see §4).

## 4. Enquiry forms (email delivery)

`POST /api/enquiry` validates input (client and server), blocks cross-origin posts, rate-limits by IP, uses a honeypot against bots, escapes all HTML, and sends the enquiry with the sender's address as `reply_to`.

Set in your hosting environment:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com (server-only) |
| `ENQUIRY_FROM` | Sender on a domain verified in Resend, e.g. `GTIS Website <enquiries@gtischool.com>` |
| `ENQUIRY_TO` | Destination inbox(es); defaults to `treasures.school@gmail.com` |
| `NEXT_PUBLIC_SITE_URL` | Live site address. Leave unset on Vercel to use the project domain; set it only when the school domain has working HTTPS, or link previews (WhatsApp, Facebook) lose their image |

**Until `RESEND_API_KEY` and `ENQUIRY_FROM` are set, the form will not pretend to send.** It returns a clear "temporarily unavailable" message with the school phone number and email.

## 5. Adding authentic photographs

The site never shows stock photos as GTIS pupils. Each photo slot shows a branded artwork panel until a real photo is added.

1. Obtain approved, high-resolution photos from the school (with parental consent for identifiable children).
2. Place them in `public/images/` (JPEG or PNG is fine; Next.js serves optimised AVIF/WebP automatically with lazy loading and responsive sizes).
3. In `content/media.json` set the slot's `src` (e.g. `"/images/graduation-2025.jpg"`) and a descriptive `alt`.
4. Gallery items can have their own `src`, `alt` and `caption`.

## 6. Deploy

Works on any Node host. Recommended: **Vercel** (import the repo, add the environment variables, deploy) or **Netlify**. Then:

- Point the domain (e.g. `gtischool.com`) at the host and enable HTTPS.
- Add the site to **Google Search Console**, verify ownership, and submit `/sitemap.xml`.
- Create or claim the **Google Business Profile** for the school so the map pin and hours match the site.

## 7. Design system

- **Brand:** the official GTIS crest (`public/images/gtis-logo-transparent.png`, set in `content/media.json` → `logo`) and its motto, "Integrity & Excellence". The colours come from the crest.
- **Layout pattern:** modelled on a modern school site with a full-bleed hero, mixed-weight taglines ("where values **SHAPE US**"), a full-screen menu overlay, a values slider, activity circles and floating quick-contact buttons.
- **Colours:** crest blue `#0866a3` / `#0a7abd` (token names `navy-*`), crest yellow `#fbcb33` (`gold-400`; `#8a6300` for yellow-family text on white), green `#23864c` (accent), white and pale blue `#f3f8fc` backgrounds. Tokens live in `src/app/globals.css` (`@theme`).
- **Type:** Poppins (light for lead words, extrabold uppercase for keywords), self-hosted via `next/font`.
- **Components:** `ButtonLink`, `SectionHeading` / `Em`, `Reveal` / `ClipReveal` / `SplitHeadline`, `Photo`, `Counter`, `PageHero`, `HomeHero`, `DepartmentCards`, `ValuesSlider`, `LearnCarousel`, `CelebrationCircles`, `NewsCard`, `Gallery`, `EnquiryForm`, `AdmissionsCTA`, `Testimonials`.
- **Motion:** scroll reveals, word-by-word headlines, parallax hero, floating bubbles, auto-advancing values slider (pausable), carousel, animated counters, gallery filters. All respect `prefers-reduced-motion`.
- **Accessibility:** skip link, landmarks, one H1 per page, visible focus rings, focus-trapped menu overlay and lightbox (Esc to close, focus restored), labelled form fields with inline errors and `aria-live` status, 44px+ touch targets.

## 8. Facts used, and what still needs the school

See [`CONTENT-STATUS.md`](CONTENT-STATUS.md).
