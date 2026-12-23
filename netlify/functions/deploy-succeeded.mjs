// Netlify invokes this on a signed deploy event. Only a production build
// generates a verification file. No account credentials go into the repo.
import submission from '../../indexnow-build.mjs'

export async function notify(data, send = fetch) {
  if (!data?.urlList.length) return
  const opts = {signal:AbortSignal.timeout(8000)}
  const check = await send(data.keyLocation, opts)
  if (!check.ok || (await check.text()).trim() !== data.key) {
    throw new Error('IndexNow verification file is not live')
  }
  const response = await send('https://api.indexnow.org/indexnow',{
    method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify(data), signal:AbortSignal.timeout(8000)
  })
  if (!response.ok) throw new Error('IndexNow returned HTTP '+response.status)
  console.log('IndexNow',response.status,data.urlList.length,'URLs')
}

export default async function handler() {
  await notify(submission)
  return new Response(null,{status:204})
}
