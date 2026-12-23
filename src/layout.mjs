import { readFileSync } from 'node:fs'
import {areas, areaPath} from './areas.mjs'
import { base, name, email, instagram, area, story, photos, menu, faq, services } from './content.mjs'

const home = readFileSync('src/home.html', 'utf8')
const form = readFileSync('src/booking.html', 'utf8')
const esc = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const icon = key => `<i data-lucide="${key}"></i>`
const photo = (i, eager = false, classes = '') => {
  const size = i > 0 && i < 5 ? 1024 : 512
  return `<picture class="${classes}"><source type="image/webp" srcset="/images/${i}.webp 512w${size > 512 ? `, /images/${i}-large.webp 1024w` : ''}" sizes="(min-width:900px) 460px, 90vw">
    <img src="/images/${i}.jpeg" width="${size}" height="${size}" alt="${photos[i]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`
}
const book = `<a href="/booking/" data-open="booking" class="pill">Request a quote ${icon('arrow-right')}</a>`
const contact = `<div class="contact-links"><a href="mailto:${email}">${icon('mail')}${email}</a>
  <a href="${instagram}">${icon('instagram')}@theminidoughnutco</a></div>`
const menuList = `<div class="flavors">${Object.entries(menu).map(([category, items]) =>
  `<div><h2>${category}</h2>${items.map(([flavor, text]) => `<h3>${flavor}</h3><p>${text}</p>`).join('')}</div>`).join('')}</div>`
const questions = (items) => `<div class="questions">${items.map(([q,a]) =>
  `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`
const serviceLinks = `<div class="service-grid">${services.map(s =>
  `<a href="/${s.slug}/">${icon(s.icon)}<h3>${esc(s.label)}</h3><p>${s.intro}</p><span>Plan your event →</span></a>`).join('')}</div>`
const parts = {
  machine: photo(0, false, 'machine blob-morph-image'),
  services: serviceLinks,
  story: `<section class="split wrap"><div><p class="hand">Hello from Chino!</p><h2>Meet the family</h2>
    <p>${story[0]}</p><a class="more" href="/about/">Our story →</a></div>${photo(5, false, 'snapshot')}</section>`,
  gallery: `<div class="gallery">${[1,2,3,4,5,6].map((i,j) =>
    `<figure>${photo(i)}<figcaption>${['Fruity Pebbles','Cinnamon Sugar','Chocolate Drizzle','Oreo Crumble','A little of each','Double drizzle'][j]}</figcaption></figure>`).join('')}</div>`,
  reviews: `<div class="reviews-box">
    <div class="embedsocial-hashtag" data-ref="d96d75964fcda8540c649ded64bbcb00d0284f62">
      <a class="feed-powered-by-es feed-powered-by-es-feed-img es-widget-branding" href="https://embedsocial.com/google-reviews-widget/" target="_blank" rel="noopener noreferrer">
        <img loading="lazy" width="24" height="24" src="https://embedsocial.com/cdn/icon/embedsocial-logo.webp" alt="EmbedSocial">
        <div class="es-widget-branding-text">Embed Google reviews</div>
      </a>
    </div>
    <a class="more" href="https://g.page/r/CU4PDqGsZ36tEBM/review" target="_blank" rel="noopener noreferrer">Leave a Google review ↗</a>
  </div>`,
  faq: `<section id="faq" class="wrap block-copy"><p class="hand">Before we roll in</p>
    <h2>Planning your party?</h2>${questions(faq.slice(0,4))}<a class="more" href="/faq/">All catering questions →</a></section>`
}
const intro = (title, kicker, text, image) => `<section class="inside"><div class="wrap split">
  <div><p class="hand">${kicker}</p><h1>${title}</h1><p>${text}</p>${book}</div>
  ${photo(image, true, 'snapshot')}</div></section>`
const page = (slug, title, description, body, extra = {}) =>
  ({ slug, title, description, body, url: base + '/' + (slug ? slug + '/' : ''), ...extra })
const directory = areas.map(a=>`<a href="/${areaPath(a)}/"><strong>${a.city} →</strong><span>${a.label}</span></a>`).join('')
const localPages = areas.map(a=>{
  const service = services.find(s=>s.slug===a.service)
  const place = a.city === 'Orange County' ? 'Orange County' : a.city + ', CA'
  return page(areaPath(a), 'Mini Doughnut Catering in '+place, a.summary,
    intro(a.city + ' Mini Doughnut Catering',a.label,a.intro,a.photo) +
    `<section class="wrap planning local-guide">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/service-areas/">Service areas</a> / ${a.city}</nav>
      <h2>Planning your event</h2>
      <div class="steps">${a.tips.map(([title,copy],i)=>`<article><span>0${i+1}</span><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
      <div class="example"><h3>Sample plan for ${a.city}</h3><p>${a.example}</p>
        <a class="more" href="/${a.service}/">${esc(service.label)} →</a></div>
      ${questions([[a.question,a.answer],faq[1],faq[2]])}
      <p>Considering a public venue? Check the rules for your specific location with the managing office.</p>
      <a class="more" href="${a.link}">${a.resource} ↗</a>
      <div class="next"><h2>When should we arrive?</h2>
        <p>Allow about an hour for setup, plus any time needed for parking and check-in.</p>
        <div class="planner" hidden><label for="serving">First serving time</label>
          <input id="serving" type="time" value="17:00"><output for="serving" aria-live="polite"></output></div>
        ${book}<a class="more" href="/menu/">Choose your flavors →</a></div>
    </section>`, {local:a})
})
export const pages = [
  page('', 'Live Mini Doughnut Catering in Chino, CA', 'Book hot mini doughnuts made on site for weddings, school fundraisers, company events and parties across the Inland Empire, Orange County and Los Angeles.',
    home.replace(/{{(\w+)}}/g, (_,key) => parts[key])),
  page('service-areas','Southern California Catering Service Areas',
    'Find mini doughnut catering near Chino, in the Inland Empire, Orange County and Los Angeles. Explore local venue guides and estimate your setup time.',
    `<section class="plain wrap"><p class="hand">We come to you</p><h1>Where we cater</h1>
    <p>${area} Pick an area for a local planning guide, or send us your venue city to check availability.</p>
    <nav class="directory" aria-label="Local catering guides">${directory}</nav>${book}</section>`),
  ...localPages,
  ...services.map(s => page(s.slug, s.title + ' | Mini Doughnut Catering', s.description,
    intro(s.title, s.kicker, s.intro, s.photo) + `<section class="wrap planning">
      <h2>Planning the details</h2><div class="steps">${s.steps.map(([title,text],i) =>
        `<article><span>0${i+1}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
      ${questions([faq[1],faq[0],faq[2]])}
      <div class="next"><h2>Let’s talk dates</h2><p>${s.ask}</p>${book}
      <a class="more" href="/menu/">See all seven flavors →</a></div>
    </section>`, {service: s})),
  page('menu','Mini Doughnut Menu & Custom Toppings','Explore all seven mini doughnut flavors, from cinnamon sugar to Oreo Crumble, and plan custom colors and toppings for your event.',
    intro('Our Menu', 'Pick a favorite', 'Seven ways to top a warm mini doughnut. Ask us about custom colors and flavors for your celebration.',1) +
    `<section class="wrap planning">${menuList}${questions([faq[4],faq[8]])}${book}</section>`),
  page('about','About Our Chino Doughnut Company','Meet the family-owned business behind the pink striped trays and find out where we make live mini doughnuts across Southern California.',
    intro('Our Story','Hello from Chino!',story[0],0) +
    `<section class="wrap block-copy"><h2>From the fryer to the party</h2><p>${story[1]}</p><p>${story[2]}</p>
    <h2 id="contact">Get in touch</h2><p>${area}</p>${contact}${book}</section>`),
  page('faq','Mini Doughnut Catering FAQs','Get answers about our Southern California catering area, setup space, event timing, flavors, quotes and school fundraisers.',
    `<section class="wrap plain block-copy"><p class="hand">Ask us anything</p><h1>Catering FAQs</h1>${questions(faq)}${book}</section>`),
  page('booking','Request an Event Quote','Ask about availability and pricing for a live mini doughnut station. Share your date, venue city and guest count.',
    `<section class="wrap plain"><h1>Book Your Event</h1>${form}</section>`),
  page('thanks','Inquiry received','Thank you for getting in touch.',
    `<section class="wrap plain block-copy"><h1>Thank you!</h1><p>We’ll follow up by email about your request. Your date is not yet reserved.</p><a class="pill" href="/">Back home</a></section>`, {hidden:true}),
  page('404','Page not found','Find our catering menu or request a quote.',
    `<section class="wrap plain block-copy"><h1>Page not found</h1><p>Try our <a class="more" href="/menu/">menu</a> or head back to the party.</p><a class="pill" href="/">Back home</a></section>`, {hidden:true})
]
const dialog = (id, title, content) => `<dialog id="${id}-modal" aria-labelledby="${id}-title">
  <div class="dialog-top"><h2 id="${id}-title">${title}</h2><button type="button" aria-label="Close ${id}" autofocus>${icon('x')}</button></div>
  <div class="dialog-body">${content}</div></dialog>`
export function layout(p) {
  const quick = !p.slug
  const current = slug => p.slug === slug ? ' aria-current="page"' : ''
  return `<a class="skip" href="#main">Skip to content</a>
    <header><div class="glass-panel bar">
      <a href="/" aria-label="The Mini Doughnut Co. home" class="brand"><img src="/images/logo.png" width="52" height="48" alt=""><span>The Mini Doughnut Co.</span></a>
      <nav aria-label="Main">
        <a href="/about/"${quick?' data-open="about"':''}${current('about')}>About</a>
        <a href="/menu/"${quick?' data-open="menu"':''}${current('menu')}>Menu</a>
        <a href="/faq/"${current('faq')}>FAQ</a>
        <a href="/about/#contact" data-open="contact">Contact</a>
      </nav><a class="pill" href="/booking/" data-open="booking">Book Now</a>
    </div></header>
    <main id="main" tabindex="-1">${p.body}
    ${!p.slug || p.service || p.slug==='about' ? `<section class="wrap nearby"><h2>Find your event area</h2>
      <div>${areas.map(a=>`<a href="/${areaPath(a)}/">${a.city}</a>`).join('')}</div>
      <a class="more" href="/service-areas/">All service areas →</a></section>` : ''}</main>
    <footer><div class="wrap"><div><a class="font-playful text-2xl" href="/">${name}</a>
      <p>${area}</p><a href="/service-areas/">Explore service areas →</a><br><a href="mailto:${email}">${email}</a></div>
      <nav aria-label="Events">${services.map(s=>`<a href="/${s.slug}/">${esc(s.label)}</a>`).join('')}</nav>
      <nav aria-label="Company"><a href="/menu/">Full menu</a><a href="/about/">About us</a><a href="/faq/">FAQs</a><a href="/booking/">Book an event</a><a href="${instagram}">Instagram ↗</a></nav>
    </div><small>© ${new Date().getFullYear()} ${name}</small></footer>
    ${quick ? dialog('menu','Our Full Menu', menuList + '<a class="more" href="/menu/">Custom flavors and allergy questions →</a>') +
      dialog('about','About Us', `<p>${story[0]}</p><p>${story[1]}</p><a class="more" href="/about/">Meet us in Chino →</a>`) : ''}
    ${dialog('contact','Contact Us',contact)}
    ${p.slug === 'booking' ? '' : dialog('booking','Book Your Event',form)}`
}
