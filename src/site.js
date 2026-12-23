// Store only an allowlisted channel and a known canonical path for this tab.
const pagePath = new URL(document.querySelector('link[rel=canonical]')?.href || location.origin).pathname
const channels = {
  ChatGPT:['chatgpt.com','chat.openai.com'], Gemini:['gemini.google.com'],
  Claude:['claude.ai'], Perplexity:['perplexity.ai'], Copilot:['copilot.microsoft.com'],
  Google:['google.com'], Bing:['bing.com'], Instagram:['instagram.com'],
  Facebook:['facebook.com'], Yelp:['yelp.com']
}
function attribution(){
  const host = document.referrer ? new URL(document.referrer).hostname : ''
  const source = new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
  const channel = Object.keys(channels).find(key=>source===key.toLowerCase() || channels[key].includes(source)) ||
    Object.keys(channels).find(key=>channels[key].some(domain=>host===domain || host.endsWith('.'+domain)))
  const entry = {channel:channel || (host && host!==location.hostname ? 'Other' : 'Direct or unknown'),path:pagePath}
  try {
    const saved = JSON.parse(sessionStorage.getItem('booking-entry'))
    if (saved && (!host || host===location.hostname) && !source) return saved
    sessionStorage.setItem('booking-entry', JSON.stringify(entry))
  } catch { /* Storage is optional. */ }
  return entry
}
const entry = attribution()
function track(event, fields={}) {
  window.dataLayer ||= []
  window.dataLayer.push({event, page_path: pagePath, channel:entry.channel, ...fields})
}
import('/web-vitals.js').then(({onLCP,onINP,onCLS})=>{
  const record = ({name,value,rating})=>track('web_vital',{metric:name,value,rating})
  onLCP(record)
  onINP(record)
  onCLS(record)
}).catch(()=>{}) // Measurement must never block a booking.

const dialogs = [...document.querySelectorAll('dialog')]
function openDialog(id, opener) {
  const dialog = document.getElementById(id + '-modal')
  if (!dialog?.showModal) return
  const back = opener || document.querySelector('[data-open="' + id + '"]')
  dialog.showModal()
  dialog.querySelector('.dialog-body').scrollTop = 0
  dialog.addEventListener('close', () => {
    if (location.hash === '#' + id) history.replaceState(null, '', location.pathname + location.search)
    back?.focus({preventScroll:true})
  }, {once:true})
  if (id === 'booking') track('booking_open')
}
dialogs.forEach(dialog => {
  dialog.querySelector('.dialog-top button').onclick = () => dialog.close()
  dialog.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return
    const items = [...dialog.querySelectorAll('a[href],button,input,select,textarea')]
      .filter(el => el.tabIndex >= 0 && !el.disabled && el.getClientRects().length)
    const first = items[0], last = items.at(-1)
    if (e.target === (e.shiftKey ? first : last)) {
      e.preventDefault()
      const next = e.shiftKey ? last : first
      next.focus()
    }
  })
  dialog.onclick = e => {
    if (e.target === dialog) dialog.close()
  }
})
document.querySelectorAll('a[data-open]').forEach(a => {
  a.addEventListener('click', e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const id = a.dataset.open
    if (document.getElementById(id+'-modal')?.showModal) {
      e.preventDefault()
      openDialog(id, a)
    } else if (id === 'booking') {
      e.preventDefault()
      document.querySelector('#name').focus()
    }
  })
})
function useHash() {
  if (location.hash === '#contact' && !document.getElementById('contact')) openDialog('contact')
  if (location.hash === '#booking') openDialog('booking')
}
window.addEventListener('hashchange', useHash)
useHash()

const form = document.forms.booking
form.elements['discovery-source'].value=entry.channel
form.elements['landing-page'].value=entry.path
form.elements['inquiry-page'].value=pagePath
const city=document.body.dataset.area
if(city && city!=='Orange County' && !form.elements.city.value) form.elements.city.value=city
const serving=document.querySelector('#serving')
if(serving){
  const planner=serving.closest('.planner')
  planner.hidden=false
  function estimate(){
    form.elements['first-serving'].value=serving.value
    if(!serving.value) {
      planner.querySelector('output').textContent='Choose a time for an estimate.'
      return
    }
    const [hour,minute]=serving.value.split(':').map(Number)
    const time=new Date(2000,0,1,hour-1,minute).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
    planner.querySelector('output').textContent='Suggested setup around '+time+(hour===0?' the previous day.':'.')
  }
  estimate()
  form.elements['first-serving'].value='' // Do not submit the suggested default as a customer choice.
  serving.addEventListener('input',estimate)
}
form.addEventListener('input',()=>track('booking_started'),{once:true})
const party = form.elements['party-type']
if (document.body.dataset.event && !party.value) party.value = document.body.dataset.event
const localDay = new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'})
form.elements['event-date'].min = localDay.format(new Date())
form.addEventListener('submit', async event => {
  event.preventDefault()
  const submit = form.querySelector('button[type=submit]')
  if (submit.disabled) return
  const status = form.querySelector('[role=status]')
  submit.disabled = true
  status.textContent = 'Sending your request…'
  const data = new URLSearchParams(new FormData(form))
  data.set('form-name', 'booking')
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch(form.action,{method:'POST',body:data,signal:controller.signal})
    if (!response.ok) throw new Error('Submission failed')
    form.reset()
    track('booking_success')
    track('generate_lead')
    location.assign('/thanks/')
  } catch {
    track('booking_error')
    status.textContent = 'We couldn’t confirm your request. Your details are still here. Try again or email us at info@theminidoughnutcompany.com.'
    submit.disabled = false
  } finally {
    clearTimeout(timeout)
  }
})

function whenNear(elements, action, margin) {
  if (!('IntersectionObserver' in window)) return elements.forEach(action)
  const observer = new IntersectionObserver(entries => {
    entries.filter(e=>e.isIntersecting).forEach(e => {
      observer.unobserve(e.target)
      action(e.target)
    })
  },{rootMargin:margin})
  elements.forEach(el=>observer.observe(el))
}
document.documentElement.classList.add('watch')
whenNear(document.querySelectorAll('.reveal,.reveal-zoom'), el=>el.classList.add('active'), '50px')
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('.magnetic-button').forEach(button=>{
    button.onpointermove = e=>{
      const rect=button.getBoundingClientRect()
      button.style.translate = (e.clientX-rect.left-rect.width/2)*0.06+'px '+(e.clientY-rect.top-rect.height/2)*0.06+'px'
    }
    button.onpointerleave=()=>button.style.translate=''
  })
}
whenNear(document.querySelectorAll('.embedsocial-hashtag'), widget=>{
  const script=document.createElement('script')
  script.src='https://embedsocial.com/cdn/ht.js'
  script.id='EmbedSocialHashtagScript'
  script.onerror=()=>widget.hidden=true
  document.head.append(script)
},'500px')

const motion = document.querySelector('.motion')
if (motion) {
  motion.hidden = false
  motion.onclick = () => {
    const paused = document.body.classList.toggle('paused')
    motion.textContent = paused ? 'Resume movement' : 'Pause movement'
  }
}
