import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {chromium} from 'playwright-core'
import {server} from './serve.mjs'
import {pages} from '../src/layout.mjs'
import {notify} from '../netlify/functions/deploy-succeeded.mjs'

const issues = []
const shots = process.env.SHOTS
const sitemap = readFileSync('dist/sitemap.xml','utf8')
const formerAreas = ['chino','chino-hills','ontario','riverside','rancho-cucamonga','orange-county','los-angeles']
const llms = readFileSync('dist/llms.txt','utf8')
assert.equal(pages.filter(p=>p.slug.startsWith('service-areas')).length,1)
for (const slug of formerAreas) {
  const path='/service-areas/'+slug+'/'
  assert.ok(!sitemap.includes(path) && !llms.includes(path))
  assert.ok(!existsSync('dist'+path+'index.html'),path)
}
const fixture = {key:'test-only',keyLocation:'https://example.com/test-only.txt',urlList:['https://example.com/'],host:'example.com'}
const calls = []
await notify(fixture, async (url,options)=>{
  calls.push(url)
  if (options.method==='POST') {
    assert.deepEqual(JSON.parse(options.body),fixture)
    return new Response(null,{status:202})
  }
  return new Response(fixture.key)
})
assert.deepEqual(calls,[fixture.keyLocation,'https://api.indexnow.org/indexnow'])
await assert.rejects(notify(fixture,async()=>new Response('stale')),/verification file/)
console.log('Simulated IndexNow submission and stale release protection passed')
for (const p of pages) {
  assert.equal(sitemap.includes('<loc>'+p.url+'</loc>'),!p.hidden)
}
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base = 'http://127.0.0.1:'+server.address().port
const browser = await chromium.launch({channel:process.env.BROWSER || 'chrome'})
try {
  for (const slug of formerAreas) {
    for (const ending of ['', '/']) {
      const res = await fetch(base+'/service-areas/'+slug+ending,{redirect:'manual'})
      assert.equal(res.status,301)
      assert.equal(res.headers.get('location'),'/service-areas/')
    }
  }
  const page = await browser.newPage()
  page.setDefaultTimeout(4000)
  page.on('pageerror', e=>issues.push(e.message))
  const local = async route=>{
    if(!route.request().url().startsWith(base+'/')) return route.abort()
    return route.continue()
  }
  await page.route('**/*',local)
  for (const reducedMotion of ['reduce','no-preference']) {
    await page.emulateMedia({reducedMotion})
    await page.goto(base+'/')
    assert.ok(await page.evaluate(()=>document.documentElement.classList.contains('watch')))
    assert.equal(await page.locator('#hero h1').evaluate(el=>getComputedStyle(el).animationName),'pageFadeInUp')
    for(const selector of ['.animate-marquee','.animate-marquee-reverse']) {
      const start = await page.locator(selector).evaluate(el=>getComputedStyle(el).transform)
      await page.waitForFunction(({selector,start})=>{
        const style = getComputedStyle(document.querySelector(selector))
        return style.animationPlayState==='running' && style.transform!=='none' && style.transform!==start
      }, {selector,start})
    }
  }
  console.log('Full motion verified with both OS preferences')
  // Check layout and contrast after entrances and viewport transitions settle.
  const settle = () => page.evaluate(async () => {
    await document.fonts.ready
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    await Promise.allSettled(document.getAnimations()
      .filter(a=>Number.isFinite(a.effect.getComputedTiming().endTime))
      .map(a=>a.finished))
  })
  async function inspect(label) {
    await settle()
    await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'})
    const failures=await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>[n.target.join(' '),n.failureSummary.slice(0,160)]).slice(0,6)]))
    if(failures.length) issues.push([label,failures])
  }
  for(const p of pages) {
    const slug = p.slug
    const path = slug==='404'?'/missing/':new URL(p.url).pathname
    await page.goto(base+path)
    await page.evaluate(()=>document.fonts.ready)
    const result=await page.evaluate(()=>{
      const ids=[...document.querySelectorAll('[id]')].map(n=>n.id)
      return {h1:document.querySelectorAll('h1').length, duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),
        canonical:document.querySelector('link[rel=canonical]')?.href,
        schema: Array.from(document.querySelectorAll('script[type="application/ld+json"]'),el=>JSON.parse(el.textContent)['@graph'].length),
        hrefs:Array.from(document.links).filter(a=>a.origin===location.origin).map(a=>a.pathname+a.hash),
        loaded:document.querySelector('header img').naturalWidth}
    })
    assert.equal(result.h1,1,slug)
    assert.deepEqual(result.duplicates,[],slug)
    assert.ok(result.loaded)
    if(!p.hidden){assert.equal(result.canonical,p.url);assert.deepEqual(result.schema,[2])}
    assert.equal(await page.locator('#serving,#first-serving,.planner').count(),0)
    if(slug==='service-areas'){
      const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph']
      assert.equal(graph[1].breadcrumb.itemListElement.at(-1).item,p.url)
      assert.equal(await page.inputValue('#city'),'')
      const copy=await page.locator('main').innerText()
      for (const city of formerAreas) assert.ok(copy.toLowerCase().includes(city.replaceAll('-',' ')))
    }
    for(const href of result.hrefs){
      const [file,id]=href.split('#')
      const target=file==='/missing/'?'dist/404.html':'dist'+file+'index.html'
      assert.ok(existsSync(target),href)
      if(id) assert.ok(readFileSync(target,'utf8').includes('id="'+id+'"'),href)
    }
    for (const width of [320,390,768,1024,1440]) {
      await page.setViewportSize({width,height:width<600?844:900})
      if (!slug) await settle()
      const bad=await page.evaluate(()=>{
        const out=[]
        if(document.documentElement.scrollWidth>innerWidth) out.push('page overflow')
        for(const el of document.querySelectorAll('header a,h1,h2,h3,summary,.gallery figure,.service-grid a,form,footer a,main a')){
          const rect=el.getBoundingClientRect()
          if(rect.width && (rect.left < -3 || rect.right>innerWidth+3 || el.scrollWidth>el.clientWidth+6 && el.clientWidth && el.tagName!=='A')) out.push(el.textContent.trim().slice(0,32))
        }
        return out
      })
      if(bad.length) issues.push([slug,width,bad])
      if(shots && ['', 'weddings','booking','menu'].includes(slug) && [390,1440].includes(width)) await page.screenshot({path:'../'+(slug||'home')+width+'.png'})
    }
    if(['','weddings','menu','faq','about','booking','service-areas'].includes(slug)) await inspect(slug||'home')
    if(shots && slug==='service-areas') await page.screenshot({path:'../service-areas.png',fullPage:true})
    console.log('Checked',path)
  }
  await page.setViewportSize({width:360,height:650})
  await page.goto(base+'/')
  for(const id of ['menu','about','contact','booking']){
    const opener=page.locator('header [data-open='+id+']')
    await opener.click()
    const dialog=page.locator('dialog[open]')
    assert.equal(await dialog.getAttribute('id'),id+'-modal')
    await page.keyboard.press('Shift+Tab')
    assert.ok(await dialog.evaluate(d=>d.contains(document.activeElement)),'focus '+id)
    if(id==='booking') await inspect('dialog')
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog[open]',{state:'hidden'})
    assert.ok(await opener.evaluate(e=>e===document.activeElement))
  }
  await page.goto(base+'/#contact')
  await page.locator('#contact-modal[open]').waitFor()
  await page.keyboard.press('Escape')
  await page.goto(base+'/service-areas/?utm_source=chatgpt.com&private=omit')
  await page.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0)
  await page.locator('header [data-open=booking]').click()
  await page.waitForFunction(()=>window.dataLayer.some(item=>item.event==='web_vital' && item.metric==='LCP'))
  await page.goto(base+'/weddings/')
  await page.locator('header [data-open=booking]').click()
  assert.equal(await page.inputValue('#party-type'),'Wedding')
  const submit=page.locator('form button[type=submit]')
  await submit.click()
  assert.equal(await page.locator('form:invalid').count(),1)
  for (const [key,val] of Object.entries({name:'Preview',phone:'555-0100',email:'test@example.com',city:'Chino','event-date':'2099-05-10','guest-count':'80'})) await page.fill('#'+key,val)
  await submit.click()
  await page.locator('.status').filter({hasText:'couldn’t'}).waitFor()
  assert.equal(await page.inputValue('#guest-count'),'80')
  let request
  await page.route('**/thanks/',route=>{
    if(route.request().method()!=='POST') return route.fallback()
    request=new URLSearchParams(route.request().postData())
    return route.fulfill({status:200,body:'ok'})
  })
  await submit.click()
  await page.waitForURL(base+'/thanks/')
  assert.equal(request.get('form-name'),'booking')
  assert.equal(request.get('guest-count'),'80')
  assert.equal(request.get('discovery-source'),'ChatGPT')
  assert.equal(request.get('landing-page'),'/service-areas/')
  assert.equal(request.get('inquiry-page'),'/weddings/')
  const plain = await browser.newPage({javaScriptEnabled:false})
  await plain.route('**/*',local)
  await plain.goto(base+'/')
  await plain.locator('header [data-open=booking]').click()
  await plain.waitForURL(base+'/booking/')
  assert.ok(await plain.locator('form button').isVisible())
  console.log('Modal, validation, offline failure, mocked success and no-JS checks passed')
  if(issues.length){console.log(JSON.stringify(issues,null,1));process.exitCode=1}
} finally {
  await browser.close()
  server.close()
}
