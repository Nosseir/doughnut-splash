import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,sep,extname} from 'node:path'
import {pathToFileURL} from 'node:url'
const root = resolve('dist')
const redirects = new Map((await readFile(resolve(root,'_redirects'),'utf8')).trim().split(/\r?\n/)
  .map(line=>line.trim().split(/\s+/)).filter(([,target,status])=>target && status?.startsWith('301')))
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.jpeg':'image/jpeg','.jpg':'image/jpeg','.png':'image/png','.ico':'image/x-icon','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain'}
export const server = createServer(async(req,res)=>{
  if(!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end('Preview only')
  try {
    let path = decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    const target=redirects.get(path.replace(/\/$/,''))
    if(target) return res.writeHead(301,{Location:target}).end()
    const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''))
    if(!file.startsWith(root+sep)) throw Error()
    const data = await readFile(file)
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'}).end(data)
  } catch {
    res.writeHead(404,{'Content-Type':'text/html'}).end(await readFile('dist/404.html'))
  }
})
if(import.meta.url===pathToFileURL(process.argv[1]).href) server.listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/'))
