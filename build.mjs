import {readFileSync, writeFileSync, mkdirSync, copyFileSync, cpSync} from 'node:fs'
import {dirname} from 'node:path'
import {execFileSync} from 'node:child_process'
import {randomUUID, createHash} from 'node:crypto'
import {base} from './src/content.mjs'
import sharp from 'sharp'
import {pages, layout} from './src/layout.mjs'
import {head, discovery} from './src/seo.mjs'

function emit(path, data) {
  mkdirSync('dist/'+dirname(path), {recursive:true})
  writeFileSync('dist/'+path, data)
}
cpSync('public','dist',{recursive:true})
copyFileSync('src/site.js','dist/site.js')
copyFileSync('node_modules/web-vitals/dist/web-vitals.js','dist/web-vitals.js')
copyFileSync('node_modules/web-vitals/LICENSE','dist/web-vitals-license.txt')
for (const family of ['fredoka','nunito','caveat']) {
  const dir = 'node_modules/@fontsource-variable/'+family
  copyFileSync(dir+'/files/'+family+'-latin-wght-normal.woff2','dist/'+family+'.woff2')
  copyFileSync(dir+'/LICENSE','dist/'+family+'-license.txt')
}
copyFileSync('node_modules/lucide-static/LICENSE','dist/lucide-license.txt')
function inlineIcons(html) {
  return html.replace(/<i data-lucide="([\w-]+)"([^>]*)><\/i>/g, (_,name,attrs)=>{
    const svg = readFileSync('node_modules/lucide-static/icons/'+name+'.svg','utf8')
    const props = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]))
    const config = {width:24,height:24,fill:'none',stroke:'currentColor','stroke-width':2,...props,'aria-hidden':true}
    return `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" ${Object.entries(config).map(([k,v])=>`${k}="${v}"`).join(' ')}>${svg.split(/<svg[^>]*>/)[1].trim()}`
  })
}
const fingerprints = {}
for (const p of pages) {
  const file = p.slug==='404' ? '404.html' : (p.slug ? p.slug+'/' : '')+'index.html'
  const city = p.local?.city || ''
  const html = head(p)+'\n<body data-area="'+city+'" data-event="' + (p.service?.type || '') + '">'+inlineIcons(layout(p))+'</body></html>\n'
  emit(file, html)
  if (!p.hidden) fingerprints[p.url]=createHash('sha256').update(html.replaceAll('\r\n','\n')).digest('hex')
}
let submission = null
if(process.env.CONTEXT==='production' && process.env.NETLIFY==='true') {
  let previous = {}
  try {
    const res=await fetch(base+'/page-versions.json',{signal:AbortSignal.timeout(4000)})
    if(res.ok) previous=await res.json() || {}
  } catch { console.warn('Could not compare with previous release') }
  const key=randomUUID().replaceAll('-','')
  const urlList=Object.keys(fingerprints).filter(url=>fingerprints[url]!==previous[url])
  emit(key+'.txt',key)
  emit('page-versions.json',JSON.stringify(fingerprints))
  submission={host:new URL(base).host,key,keyLocation:base+'/'+key+'.txt',urlList}
}
writeFileSync('indexnow-build.mjs','export default '+JSON.stringify(submission)+'\n')
for(const [file,data] of Object.entries(discovery(pages))) emit(file,data+'\n')
execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','-i','src/site.css','-o','dist/site.css','--content','./dist/**/*.html','--minify'],{stdio:'inherit'})

mkdirSync('dist/images',{recursive:true})
for(let i=0;i<=6;i++){
  const original = 'images/'+i+'.jpeg'
  const image = sharp(original)
  copyFileSync(original,'dist/'+original)
  if((await image.metadata()).width>512) await image.clone().webp({quality:83}).toFile(`dist/images/${i}-large.webp`)
  await image.resize(512).webp({quality:82}).toFile(`dist/images/${i}.webp`)
}
const logo = sharp('images/logo.png')
await logo.clone().resize(256,256,{fit:'contain',background:'#ffffff00'}).png({palette:true}).toFile('dist/images/logo.png')
const icon = await logo.resize(32,32,{fit:'contain',background:'#ffffff00'}).png().toBuffer()
const header = Buffer.from('00000100010020200000010020000000000016000000','hex')
header.writeUInt32LE(icon.length,14)
emit('favicon.ico',Buffer.concat([header,icon]))
const tiles = await Promise.all([1,5,3].map(async(i,j)=>({
  input:await sharp(`images/${i}.jpeg`).resize(j===1?630:285,630,{fit:'cover'}).png().toBuffer(),
  left:[0,285,915][j], top:0
})))
await sharp({create:{width:1200,height:630,channels:3,background:'#fff'}}).composite(tiles).jpeg({quality:85}).toFile('dist/images/share.jpg')
console.log('Built '+pages.length+' pages in dist/')
