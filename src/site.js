// Expose anonymous event names to a site owner's analytics integration.
function track(event) {
  window.dataLayer ||= []
  window.dataLayer.push({event, page_path: location.pathname})
}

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
    location.assign('/thanks/')
  } catch {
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
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
if (!reduced.matches) {
  document.documentElement.classList.add('watch')
  whenNear(document.querySelectorAll('.reveal,.reveal-zoom'), el=>el.classList.add('active'), '50px')
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.magnetic-button').forEach(button=>{
      button.onpointermove = e=>{
        if (reduced.matches) return
        const rect=button.getBoundingClientRect()
        button.style.translate = (e.clientX-rect.left-rect.width/2)*0.06+'px '+(e.clientY-rect.top-rect.height/2)*0.06+'px'
      }
      button.onpointerleave=()=>button.style.translate=''
    })
  }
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
