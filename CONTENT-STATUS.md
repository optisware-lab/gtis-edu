# Content status: verified facts and items needed from GTIS

The site only states facts from the sources below. Nothing about accreditation, exam results, facilities, class sizes, fees, awards or rankings has been added.

## Verified facts used

| Fact | Source |
| --- | --- |
| Name, address (No. I/F 49, Site 4, Community 1, Tema, near Our Lady of Mercy Catholic Church) | School brief; Instagram bio |
| Founded September 2006; began with early childhood, later primary and JHS | School brief; Instagram bio |
| Proprietor: Mrs Rejoice Lawer (Laweh) | School brief; Ghana News Agency |
| Phones +233 26 620 0616, +233 30 393 7171; email treasures.school@gmail.com | School brief |
| Hours Mon–Fri 7:00–17:00, Sat 8:00–13:00 | School brief |
| Activities: Traditional Day, Career Day, Fruit Day, graduation, inter-school quizzes, community awareness | School brief |
| 16th Graduation, Speech and Prize Giving Day, 24 July 2025; 20 KG2 graduates; theme "Empowered by Excellence: Guided by Integrity"; remarks by Mrs Elizabeth Esi Ogbey and Mrs Laweh (paraphrased) | [Ghana News Agency, 25 July 2025](https://gna.org.gh/2025/07/golden-treasures-international-school-holds-graduation-ceremony/) |
| Founded 18 September 2006 by Mrs Rejoice Lawer (inspired by Isaiah 45:3); vision and mission; registered with GES; limited liability company, directors Mr George Lawer and Mrs Rejoice Lawer; preschool from 6 months (Nursery I–II, KG I–II) blending GES KG and American early childhood programmes to Montessori standards; Primary Grade 1–6; inclusive learning environment principles; colours golden yellow, dark red, dark blue and their meanings; slogan "Home away from home"; Yellow Day, Professional Day, School Anniversary (18 Sept), Birthdays, Graduation, Open Day | GTIS profile brochure (supplied by the school) |
| Fruit Day image: baskets of oranges, public domain (CC0) photo by Camilopiz, https://commons.wikimedia.org/wiki/File:Amaronji.jpg. No attribution required; replace with a GTIS Fruit Day photo when available | Wikimedia Commons |
| The Greenwich Meridian (0° longitude) runs through Tema, about 630 km north of the Equator; distances to eight cities on the About page globe | Geography; distances are great-circle figures calculated in `src/effects/cities.ts`, rounded to 10 km |
| Globe land outline | Natural Earth 1:110m, public domain |
| Official crest and motto "Integrity & Excellence" | Crest supplied with the redesign brief (`public/images/gtis-logo.png`) |
| "Years of educating" counter | Calculated from September 2006 at build time (20 in 2026) |

## Needed from the school before launch

| # | Item | Where it goes | Current state |
| --- | --- | --- | --- |
| 1 | **Vector logo** (SVG or larger PNG) for sharper print and large screens | `content/media.json` → `logo.src` | Official crest in use (455×439 PNG, background removed) |
| 2 | **Event photos wanted** (these events currently show general GTIS photos, captioned by what they show, not as photos of the event): Yellow Day, Professional Day, Fruit Day (stock fruit photo), School Anniversary and Open Day (show the band and a preschool class), the school building. Traditional Day and graduation now have real photos. **Confirm parental consent** for the 28 school photos now in `public/images/gtis/` | `public/images/` + `content/media.json` | The homepage, departments and gallery use the school's own photos. The six activity rows above still use labelled stand-ins credited on `/credits` |
| 3 | **Approval of values** (vision and mission now from the official brochure; founder spelling Lawer confirmed) | `content/about.json`; homepage values slider in `src/app/page.tsx` | Draft copy written from verified themes. Integrity and Excellence come from the motto; "Care" is a draft. **Must be approved or replaced.** |
| 4 | **Proprietor's welcome message** (approved text) | `content/about.json` → `proprietorWelcome` | Shows her remarks as reported by GNA, with attribution |
| 5 | **Testimonials** with written permission | `content/testimonials.json` (`approved: true`) | Shows a "share your story" invitation |
| 6 | Curriculum and subjects per department | `content/departments.json` | Visitors are asked to contact admissions |
| 7 | Admission requirements, documents, process | `/admissions` steps and FAQ | General enquiry → talk → visit → complete steps |
| 8 | Upcoming event dates | `content/news.json` (`type: "event"`) | Shows annual highlights + Facebook link |
| 9 | Confirm **+233 26 620 0616 is on WhatsApp** | `content/site.json` → `whatsapp` | Assumed; floating button uses it |
| 10 | Domain: is `gtischool.com` the school's (linked from Instagram; its HTTPS certificate is currently misconfigured)? | `NEXT_PUBLIC_SITE_URL` | Used as canonical domain |
| 11 | Resend account + verified sender domain | Hosting env vars | Form shows phone/email fallback until set |

## Photo research notes

- Public Instagram (@goldentreasuresint.school) shows a few 2018 posts; the Facebook page content is not publicly readable without login. These photos were **not** copied: they belong to the school, platform links expire, and publishing children's images needs the school's confirmation of consent. Please supply originals.
- The GNA article's image could not be retrieved.
