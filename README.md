# The Mini Doughnut Company

The site generates static HTML from shared content. Netlify runs the build and publishes only `dist/`. Keep the original photos and logo in `images/`.

## Local development

Use Node 22 or 24. Install dependencies with `npm ci`, run `npm run build`, then run `npm run preview`. Open [the local preview](http://127.0.0.1:4173/). Rebuild after changes. The preview rejects form submissions.

Run `npm test` after building. The browser checks use installed Google Chrome by default. Set the BROWSER environment variable to msedge to use Edge. Tests block external requests and simulate a successful form response locally.

## Editing

- Edit service pages, business details, menu descriptions and FAQ answers in `src/content.mjs`.
- Edit the homepage artwork and sections in `src/home.html`. The shared header, footer, page templates and dialogs are in `src/layout.mjs`.
- Edit booking fields in `src/booking.html`. Keep the Netlify form name, honeypot and confirmation URL consistent with `src/site.js`.
- `src/seo.mjs` builds the structured data, social cards, robots rules, sitemap and llms.txt. Keep business facts aligned with visible copy. Only list public canonical pages in the sitemap.
- `build.mjs` compiles Tailwind, embeds icons, copies licensed fonts and generates responsive WebP photos, the social preview and favicon. The headers and redirects are in `public/`.

## Operations

Netlify Forms must have form detection enabled for `booking`. Verify that a deployed page has a hidden form-name input and check form notifications in Netlify. An inquiry is not an event reservation. Count submissions in Netlify.

The browser pushes `booking_open` and `booking_success` events with the page path to `window.dataLayer`. No analytics account, tracking ID or third-party tag manager is bundled. The success event represents an accepted HTTP response. Confirm delivery in Netlify before relying on notification email.

Use the owner's verified Search Console and Bing Webmaster Tools properties to submit [the sitemap](https://theminidoughnutcompany.com/sitemap.xml). Keep the Google Business Profile aligned with the public service areas. Publish specific pricing, eligibility, documents, dates, and customer quotes only once supplied and approved.
