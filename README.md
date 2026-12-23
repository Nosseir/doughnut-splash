# The Mini Doughnut Company

The site generates static HTML from shared content. Netlify runs the build and publishes only `dist/`. Keep the original photos and logo in `images/`.

## Local development

Use Node 22 or 24. Install dependencies with `npm ci`, run `npm run build`, then run `npm run preview`. Open [the local preview](http://127.0.0.1:4173/). Rebuild after changes. The preview rejects form submissions.

Run `npm test` after building. The browser checks use installed Google Chrome by default. Set the BROWSER environment variable to msedge to use Edge. Tests block external requests and simulate a successful form response locally.

## Editing

- Edit service pages, business details, menu descriptions and FAQ answers in `src/content.mjs`. The consolidated service-area page is in `src/layout.mjs`. Keep the former city URLs redirected to `/service-areas/` in `public/_redirects`.
- Edit the homepage artwork and sections in `src/home.html`. The shared header, footer, page templates and dialogs are in `src/layout.mjs`.
- Edit booking fields in `src/booking.html`. Keep the Netlify form name, honeypot and confirmation URL consistent with `src/site.js`.
- `src/seo.mjs` builds the structured data, social cards, robots rules, sitemap and llms.txt. Keep business facts aligned with visible copy. Only list public canonical pages in the sitemap.
- `build.mjs` compiles Tailwind, embeds icons, copies licensed fonts and generates responsive WebP photos, the social preview and favicon. The headers and redirects are in `public/`.

## Operations

Netlify Forms must have form detection enabled for `booking`. Verify that a deployed page has a hidden form-name input and check form notifications in Netlify. An inquiry is not an event reservation. Count submissions in Netlify.

The form records a broad referral channel, landing path and inquiry path. The browser retains attribution for this tab in session storage. A missing referrer is not proof of direct traffic. No query strings, raw referrer URLs or form values go into the analytics events. Ordinary Netlify form delivery still includes the contact and event details the visitor submits.

The browser pushes booking_open, booking_started, booking_error, booking_success and generate_lead events to `window.dataLayer`. Count only one success event per inquiry. The web_vital event carries the metric name, numeric value and rating for LCP, CLS or INP when available. This is local instrumentation. No third-party analytics destination is configured. Check Netlify Forms for actual submissions.

## Discovery

The production build compares generated page fingerprints with the previous page-versions.json. It creates an IndexNow proof file and a private generated module consumed by the Netlify deploy-succeeded function. The function checks the proof on the public domain before sending changed canonical URLs. Check function logs for the HTTP status. An accepted request does not guarantee indexing. Local builds and previews disable submissions.

Use the owner's verified Search Console and Bing Webmaster Tools properties to submit [the sitemap](https://theminidoughnutcompany.com/sitemap.xml). Keep the Google Business Profile aligned with the public service areas. Publish specific pricing, eligibility, documents, dates and customer quotes only once supplied and approved.
