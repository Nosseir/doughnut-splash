import {base, name, email, instagram, area, services, menu} from './content.mjs'
import {areas, areaPath} from './areas.mjs'

const provider = {'@id':base+'/#business'}
const catering = s => ({
  '@type':'Service', '@id':base+'/'+s.slug+'/#service', url:base+'/'+s.slug+'/',
  provider, name:s.title + ' – Mini Doughnut Catering', description:s.intro
})
const flavors = {
  '@type':'Menu', '@id':base+'/menu/#flavors', url:base+'/menu/', name:'Mini Doughnut Menu',
  hasMenuSection:Object.entries(menu).map(([name, items]) => ({
    '@type':'MenuSection', name, hasMenuItem:items.map(([name,description])=>({'@type':'MenuItem',name,description}))
  }))
}
const business = {
  ...provider, '@type':'FoodEstablishment', name, alternateName:'The Mini Doughnut Co.',
  url:base+'/', logo:base+'/images/logo.png', image:[0,5].map(i=>base+'/images/'+i+'.jpeg'),
  email, sameAs:[instagram], servesCuisine:['Dessert','Mini doughnuts'],
  description: 'Family-owned live mini doughnut catering. '+area,
  address:{'@type':'PostalAddress',addressLocality:'Chino',addressRegion:'CA',addressCountry:'US'},
  areaServed:[...areas.map(a=>({'@type':a.city==='Orange County'?'AdministrativeArea':'City',
    name:a.city+', California'})),'Inland Empire','Riverside County','San Bernardino County'],
  hasMenu:flavors, makesOffer:services.map(s=>({'@type':'Offer',itemOffered:catering(s)}))
}
export function head(p) {
  const url = p.url
  const title = (p.title + ' | The Mini Doughnut Co.').replaceAll('&','&amp;')
  const graph = [business, {
    '@type':p.slug==='about' ? 'AboutPage':'WebPage', '@id':url+'#page', url, name:p.title,
    description:p.description, about:provider,
    mainEntity:p.service ? {'@id':catering(p.service)['@id']} : p.slug==='menu' ? {'@id':flavors['@id']} : provider
  }]
  if (p.local) {
    const service = {'@type':'Service','@id':url+'#service',name:p.title,
      serviceType:'On-site mini doughnut catering',provider,url,description:p.description,
      areaServed:business.areaServed.find(a=>a.name===p.local.city+', California')}
    graph[1].mainEntity={'@id':service['@id']}
    graph.push(service)
  }
  if(p.slug==='service-areas'){
    graph[1]['@type']='CollectionPage'
    graph[1].mainEntity={'@type':'ItemList',itemListElement:areas.map((a,i)=>({
      '@type':'ListItem',position:i+1,name:a.city,url:base+'/'+areaPath(a)+'/'
    }))}
  }
  if(p.slug && !p.hidden){
    const trail = [[name,base+'/']]
    if (p.local) trail.push(['Service areas',base+'/service-areas/'])
    trail.push([p.local?.city || p.title,url])
    graph[1].breadcrumb={'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({
      '@type':'ListItem',name,item,position:i+1
    }))}
  }
  graph[1].isPartOf={'@type':'WebSite','@id':base+'/#website',name,url:base+'/',publisher:provider}
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${p.description}">
${p.hidden ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="${name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${p.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}/images/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Assorted mini doughnuts from The Mini Doughnut Company">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${p.description}">
<meta name="twitter:image" content="${base}/images/share.jpg">
<meta name="twitter:image:alt" content="Assorted mini doughnuts from The Mini Doughnut Company">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`}
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/images/logo.png">
<link rel="preload" href="/fredoka.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
<script defer src="/site.js"></script>
</head>`
}
export function discovery(pages) {
  const visible = pages.filter(p=>!p.hidden)
  return {
    'sitemap.xml':`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${visible.map(p=>`  <url><loc>${p.url}</loc></url>`).join('\n')}
</urlset>`,
    'robots.txt':`User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml`,
    'llms.txt':`# ${name}

> Family-owned live mini doughnut catering. ${area}

## Website

${visible.map(p=>`- [${p.title}](${p.url}): ${p.description}`).join('\n')}

## Flavors

${Object.values(menu).flat().map(([flavor])=>flavor).join(', ')}. Ask about custom colors and flavors.

## Contact

- [Booking inquiry](${base}/booking/)
- [Email](mailto:${email})
- [Instagram](${instagram})`
  }
}
