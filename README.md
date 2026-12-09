<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/5bf8802c-4014-4c75-93ec-9b5b1001242f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev` (Vite dev server on http://localhost:5173)
3. Preview the production build:
   `npm run build && npm run start`

## Form submissions → Gmail

This site has **no backend**. Every enquiry form sends the submission to Gmail
through [EmailJS](https://www.emailjs.com) and then opens WhatsApp with the same
details pre-filled.

One-time setup:

1. Create a free EmailJS account and add a **Gmail** service.
2. Create an email template whose recipient is your Gmail address. Use these
   template variables (they are sent by `src/utils/enquiry.ts`):
   `{{name}}`, `{{phone}}`, `{{service}}`, `{{pickup}}`, `{{destination}}`,
   `{{date}}`, `{{time}}`, `{{message}}`, `{{route}}`, `{{source}}`,
   `{{submitted_at}}`.
3. Copy your IDs into `.env.local`:

   ```
   VITE_EMAILJS_PUBLIC_KEY="..."
   VITE_EMAILJS_SERVICE_ID="..."
   VITE_EMAILJS_TEMPLATE_ID="..."
   ```

4. Rebuild. If the three values are missing the site still works: submissions
   are simply not emailed, and the dev console warns about it.

Note that these three values end up in the public JavaScript bundle. That is how
EmailJS is designed to work — the public key can only send through your own
template, to your own inbox.

## Static hosting (no backend)

The site is fully static. Nothing runs on a server:

- `npm run dev` starts the Vite dev server.
- `npm run build` writes `dist/`, which can be uploaded to any static host.
- `npm run start` serves that output locally with `vite preview`.

There are no API routes. `server.ts` is legacy from the original scaffold and is
no longer referenced by any script; the same applies to `src/pages/AdminEnquiries.tsx`,
which needed a backend and is no longer routed.

Because routing is client-side, the host must send unknown paths to `index.html`,
otherwise refreshing a sub-page such as `/ambulance-service-in-tirupati/` returns a
404. `public/_redirects` already contains `/*  /index.html  200` for Netlify and
Cloudflare Pages. On Vercel, add a rewrite of `/(.*)` to `/index.html` instead.
