# Venky Ambulance Services — Nellore

Marketing website for **Venky Ambulance Services**, an ambulance and freezer box
service based in Nellore, Andhra Pradesh.

- Phone: **6304935877** — [`tel:+916304935877`](tel:+916304935877)
- WhatsApp: <https://wa.me/916304935877>
- Booking assistance: 24/7

The site is **fully static**: no server, no database, no API. Enquiries are handed
to WhatsApp (and optionally emailed via EmailJS), so it can be hosted on any static
host for free.

---

## Tech stack

| Purpose | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 8 (`@vitejs/plugin-react`) |
| Routing | React Router 7 (`BrowserRouter`) |
| Styling | Tailwind CSS 4 + a few component CSS files in `src/styles/` |
| Icons | `lucide-react` |
| Font | Figtree (Google Fonts, loaded in `index.html`) |
| Email | EmailJS REST API (no SDK dependency) |

Brand colours: emergency red `#D92332`, dark navy `#142B49`, white `#FFFFFF`,
light background `#F5F7FA`.

---

## Getting started

**Prerequisites:** Node.js 20 or newer.

```bash
npm install        # see the note below if it fails
npm run dev        # Vite dev server → http://localhost:5173
```

> **Install note:** a leftover `esbuild` version pin in `devDependencies` conflicts
> with Vite 8's peer range, so a plain `npm install` can fail with `ERESOLVE`.
> Either run `npm install --legacy-peer-deps`, or remove the `esbuild` entry from
> `package.json` and install normally.

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production build into `dist/` |
| `npm run start` | Serves the built `dist/` with `vite preview` |
| `npm run preview` | Same as above, bound to localhost only |
| `npm run lint` | `tsc --noEmit` — type check, no build output |
| `npm run clean` | Removes `dist/` |

---

## Pages and URL structure

All URLs are client-side routes with a trailing slash.

| Route | Page |
| --- | --- |
| `/` | Home (hero slider, services, coverage, booking steps, form, FAQ) |
| `/about-us/` | About the service |
| `/ambulance-services/` | Overview of all service categories |
| `/ambulance-service-locations/` | Locations directory |
| `/ambulance-service-andhra-pradesh/` | Andhra Pradesh coverage + city links |
| `/omni-ambulance-service-nellore/` | Omni ambulance |
| `/eeco-ambulance-service-nellore/` | Eeco ambulance |
| `/force-tempo-ambulance-service-nellore/` | Force Tempo ambulance |
| `/freezer-box-ambulance-service-nellore/` | Freezer box ambulance |
| `/freezer-box-services-nellore/` | Standalone freezer box services |
| `/contact-us/` | Contact page |
| `/gallery/` | Ambulance photo gallery (`public/gallery/`, listed in `src/data/gallery.ts`) |
| `/ambulance-service-in-<city>/` | 10 city pages: Nellore, Tirupati, Vijayawada, Guntur, Visakhapatnam, Kurnool, Kadapa, Ongole, Chittoor, Rajahmundry |
| `/ambulance-from-<from>-to-<to>/` | 19 intercity route pages, e.g. `/ambulance-from-nellore-to-tirupati/` |
| anything else | "Page Not Found" / "Route Not Found" screen with call and navigation links |

City and route pages are data-driven: one template renders every city, one renders
every route. Add an entry to the data file and a route is generated.

### Editing content

| File | Controls |
| --- | --- |
| `src/pages/Home.tsx` | Homepage section copy and imagery |
| `src/data/services.ts` | Service names, descriptions, features, SEO text |
| `src/data/cities.ts` | City names, areas, landmarks, FAQs, SEO text |
| `src/data/intercityRoutes.ts` | Route copy, sections, FAQs, CTA, SEO text |
| `src/data/faqs.ts` | Homepage FAQ |
| `src/components/HeroSlider.tsx` | The five hero slides |

---

## Hero slider

`src/components/HeroSlider.tsx` + `src/styles/HeroSlider.css`.

- Five slides, one per service, each with its own photograph, label, heading,
  description and `Call Now` / WhatsApp buttons.
- Fades automatically every 5.5 seconds.
- Pauses while the mouse rests on it and while the browser tab is hidden.
- Swipeable on touch devices; arrow keys work when the slider has focus.
- Prev/next arrows plus five indicator dots.
- Only the first slide uses an `<h1>`; the rest are `<h2>`, so the page keeps a
  single top-level heading.
- All slide text is real HTML (not baked into images) and images carry
  descriptive `alt` text.
- Honours `prefers-reduced-motion`: autoplay and transitions switch off.

The photographs are representative ambulance/medical images, not photos of a
specific fleet.

---

## Enquiries: WhatsApp first, Gmail second

There is no backend, so a submission never reaches a server of ours.

1. The visitor submits a form.
2. WhatsApp opens in a new tab with the enquiry already written out, addressed to
   **916304935877**.
3. In parallel, `src/utils/enquiry.ts` posts the same details to EmailJS so a copy
   lands in the business inbox.

WhatsApp is opened first so the browser still treats the click as a user gesture
(pop-ups stay allowed). If emailing fails, the visitor is still connected to
WhatsApp — email failure never blocks the enquiry.

A floating WhatsApp button (bottom-right on every page) and a mobile booking bar
(Call / WhatsApp / Enquire) give visitors a one-tap route in from anywhere.

### EmailJS setup (one-time, optional)

1. Create a free account at <https://www.emailjs.com> and add a **Gmail** service.
2. Create an email template addressed to your Gmail inbox. It can use these
   variables: `{{name}}`, `{{phone}}`, `{{service}}`, `{{pickup}}`,
   `{{destination}}`, `{{date}}`, `{{time}}`, `{{message}}`, `{{route}}`,
   `{{source}}`, `{{submitted_at}}`.
3. Put the three IDs in `.env.local` (never committed):

   ```bash
   VITE_EMAILJS_PUBLIC_KEY="..."
   VITE_EMAILJS_SERVICE_ID="..."
   VITE_EMAILJS_TEMPLATE_ID="..."
   ```

4. Rebuild. Without these values the site still works — submissions just are not
   emailed, and the browser console warns about the missing configuration.

These values ship inside the public JavaScript bundle. That is how EmailJS is
designed: the public key can only send through your own template, to your own
inbox. Never put a Gmail password or app password in the project.

`.env.example` also lists `GEMINI_API_KEY` and `APP_URL`; they are leftovers from
the original scaffold and are not used by any code here.

---

## Deployment

The site is static — upload the build output, no Node runtime required.

```bash
npm run build      # writes dist/
```

Because routing happens in the browser, the host must serve `index.html` for
unknown paths. Otherwise refreshing a page like
`/ambulance-service-in-tirupati/` returns 404. Only the home page is a real
file; every other page is built by JavaScript after the page loads.

**The build has a fallback for every host.** `npm run build` writes
`dist/404.html` as a copy of `dist/index.html`. A host that cannot find a page
serves that copy, the app starts, and the router shows the right page. The
address in the browser bar stays correct.

| Host | What the build gives you | What you do |
| --- | --- | --- |
| Vercel | `vercel.json` rewrite | Nothing. Push, or upload `dist/` |
| Netlify, Cloudflare Pages | `_redirects` (`/*  /index.html  200`) | Nothing. Upload `dist/` |
| cPanel, Hostinger, Apache | `.htaccess` rewrite | Upload the **contents** of `dist/`, with hidden files shown so `.htaccess` goes too |
| GitHub Pages, Firebase, Render, S3 + CloudFront, IIS | `404.html` copy of the app | Set the not-found page to `404.html`. GitHub Pages and Firebase do this by default |
| Any other static host | `404.html` copy of the app | Set `404.html` as the not-found page |
| A host with no not-found setting and no rewrite rule (rare) | — | Change one line to hash URLs, below |

**If your host gives you no control at all:** change `BrowserRouter` to
`HashRouter` in `src/App.tsx`. Every page then loads from `/`, so all hosts work
with no setup. Page URLs become `/#/gallery/`. The cost is weaker search engine
indexing, so use this only when the table above cannot help.

**nginx:** add `try_files $uri $uri/ /index.html;` inside `location /`.

---

## SEO notes

- Every page sets its own `document.title` and meta description.
- Intercity route pages also set `og:title`, `og:description` and a canonical URL
  built from the current origin, so canonicals follow whichever domain serves the
  site.
- Route pages include `Service` JSON-LD structured data.
- `public/sitemap.xml` lists all 40 published URLs and `public/robots.txt` points
to it. Both are written against `https://venkyambulanceservicesnellore.com`, the
address the site is meant to be live on. If the site moves to another domain, update
the `loc` values and the `Sitemap:` line. When adding a city or route to the data files, add its URL to the
sitemap too.
- Copy avoids invented prices, distances, travel times and vehicle availability
  claims; bookings are always "subject to confirmation".

---

## Project structure

```
index.html                 # Vite entry, fonts, default meta
public/_redirects          # SPA fallback for Netlify / Cloudflare Pages
src/
  App.tsx                  # Router, header/footer, all routes
  main.tsx                 # React root
  index.css                # Tailwind + base styles
  components/              # Header, Footer, HeroSlider, EnquiryForm, FAQSection,
                           # CTASection, MobileBookingBar, FloatingWhatsApp, ServiceCard
  data/                    # services, cities, intercity routes, FAQs
  pages/                   # page components (routes/ holds the intercity template)
  styles/                 # per-page CSS for the larger pages and the hero slider
  utils/enquiry.ts         # WhatsApp + EmailJS helpers
server.ts                  # legacy scaffold Express server — unused
```

`npm run dev`, `npm run build` and `npm run start` never touch `server.ts`. It is
kept only because there is no earlier history to restore it from if deleted.
`src/pages/AdminEnquiries.tsx`, `src/pages/About.tsx`, `src/pages/ServicePage.tsx`
and `src/components/ServiceCard.tsx` are likewise unused.

---

## Checks before committing

```bash
npm run lint       # tsc --noEmit
npm run build
```

`npm run build` prints a warning about a JavaScript chunk larger than 500 kB. That
is expected for this single-page bundle and does not affect the site.
