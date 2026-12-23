// GA4 is intentionally dormant until Arcova has a verified web stream.
// Before enabling, disable enhanced measurement for outbound links, forms
// and history changes. The events below avoid raw URLs and duplicate views.
;(() => {
  'use strict'
  const GA_ID = ''
  const pages = new Map([['/', 'home'], ['/cotiza/', 'cotiza'], ['/documentos/', 'documentos'], ['/alo-bot/', 'alo-bot']])
  const page = pages.get(location.pathname)
  if (!/^G-[A-Z0-9]{6,16}$/.test(GA_ID) || !page || location.origin !== 'https://arcovaco.com') return

  const key = 'arcova-analytics-v2'
  const lang = () => document.documentElement.lang.startsWith('en') ? 'en' : 'es'
  let enabled = false, loaded = false
  const demos = new Set()
  const consent = analytics_storage => ({
    analytics_storage, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  })
  const preferences = document.createElement('button')
  preferences.type = 'button'
  preferences.style.cssText = 'color:inherit;font:inherit;font-size:14px;text-decoration:underline;padding:6px 0'
  const banner = document.createElement('aside')
  banner.setAttribute('role', 'region')
  banner.style.cssText = 'position:fixed;inset:auto 12px max(12px,env(safe-area-inset-bottom));max-width:640px;margin:auto;padding:18px;z-index:9999;border:1px solid #736b99;border-radius:20px;color:white;background:#151039;font:500 15px/1.5 Poppins,Pop,system-ui,sans-serif;box-shadow:0 8px 40px #100c3633;max-height:85vh;overflow:auto'
  const text = document.createElement('div')
  const choices = document.createElement('div')
  choices.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;margin-top:12px'
  const decline = document.createElement('button'), accept = document.createElement('button')
  for (const button of [decline,accept]) {
    button.type = 'button'
    button.style.cssText = 'background:white;color:#29116d;border:0;font:inherit;font-weight:600;border-radius:30px;padding:10px 18px'
    choices.append(button)
  }
  banner.append(text,choices)
  function translate(){
    const en = lang() === 'en'
    preferences.textContent = en ? 'Analytics cookies' : 'Cookies de analítica'
    banner.setAttribute('aria-label', preferences.textContent)
    text.textContent = en
      ? 'May we use Google Analytics cookies to measure visits, demo activity and contact requests? You can change your choice in the footer.'
      : '¿Nos permites usar cookies de Google Analytics para medir visitas, uso de demos y solicitudes de contacto? Puedes cambiar tu elección al pie de la página.'
    decline.textContent = en ? 'Decline' : 'Rechazar'
    accept.textContent = en ? 'Accept' : 'Aceptar'
  }
  function gtag(){ window.dataLayer.push(arguments) }
  function start(){
    if (enabled) return
    window['ga-disable-' + GA_ID] = false
    enabled = true
    if (loaded) {
      gtag('consent','update',consent('granted'))
      return
    }
    loaded = true
    window.dataLayer = window.dataLayer || []
    gtag('consent','default',consent('denied'))
    gtag('consent','update',consent('granted'))
    gtag('js',new Date())
    let referrer = ''
    try { referrer = new URL(document.referrer).origin } catch {}
    gtag('config',GA_ID,{
      page_location: location.origin + location.pathname,
      page_referrer: referrer,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_flags: 'SameSite=Lax;Secure'
    })
    const tag = document.createElement('script')
    tag.async = true
    tag.referrerPolicy = 'no-referrer'
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID
    document.head.append(tag)
  }
  function choose(allow){
    try { localStorage.setItem(key,allow?'granted':'denied') } catch {}
    const wasFocused = banner.contains(document.activeElement)
    banner.remove()
    if (wasFocused) preferences.focus({preventScroll:true})
    if (allow) return start()
    stop()
  }
  function stop(){
    if (!enabled) return
    enabled = false
    window['ga-disable-' + GA_ID] = true
    gtag('consent','update',consent('denied'))
    for (const cookie of ['_ga','_ga_'+GA_ID.slice(2)]) {
      document.cookie = cookie + '=; Max-Age=0; Path=/; Secure; SameSite=Lax'
      document.cookie = cookie + '=; Max-Age=0; Path=/; Domain=arcovaco.com; Secure; SameSite=Lax'
    }
  }
  // Honor withdrawal in other tabs as well, including cleared storage.
  window.addEventListener('storage', event => {
    if ((event.key === key || event.key === null) && event.newValue !== 'granted' && enabled) {
      stop()
    }
  })
  function init(){
    translate()
    window.addEventListener('arcova:lang',translate)
    const footer = document.querySelector('.footer__bar, footer .tail, footer.wrap') || document.querySelector('footer')
    footer?.append(preferences)
    preferences.onclick = () => { document.body.append(banner); decline.focus({preventScroll:true}) }
    decline.onclick = () => choose(false)
    accept.onclick = () => choose(true)
    let saved
    try { saved = localStorage.getItem(key) } catch {}
    if (saved === 'granted') start()
    else if (saved !== 'denied') document.body.append(banner)
  }
  function track(name,fields={}){
    if(enabled) gtag('event',name,{send_to:GA_ID,product:page,site_language:lang(),...fields})
  }
  function demo(mode){
    if(!enabled || demos.has(mode)) return
    demos.add(mode)
    track('demo_start',{demo_type:mode})
  }
  window.addEventListener('arcova:lead',()=>track('generate_lead'))
  document.addEventListener('playing',e=>{
    if(page==='alo-bot' && e.target.id==='call') demo('voice')
  },true)
  document.addEventListener('input',e=>{
    if(!e.target.closest('#example')) return
    if(page==='cotiza') demo('calculator')
    if(page==='documentos') demo('review')
  })
  document.addEventListener('click',e=>{
    if(!enabled) return
    if(page==='alo-bot' && e.target.closest('#chatChoices button')) demo('chat')
    const a = e.target.closest('a[href]')
    if(!a) return
    if(a.protocol==='https:' && ['wa.me','api.whatsapp.com'].includes(a.hostname)) track('whatsapp_click')
    if(a.protocol==='tel:') track('phone_click')
    if(a.protocol==='mailto:') track('email_click')
  },true)
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true})
  else init()
})()
