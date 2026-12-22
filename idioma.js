// Shared preference across the four public pages. A campaign URL is a
// one-visit override. Only explicit choices change the saved preference.
(() => {
  const key = 'arcova-lang'
  const valid = value => value === 'en' || value === 'es'
  function detect() {
    const requested = new URLSearchParams(location.search).get('lang')
    if (valid(requested)) return requested
    try {
      const saved = localStorage.getItem(key)
      if (valid(saved)) return saved
    } catch {}
    for (const tag of [...(navigator.languages || []), navigator.language || '']) {
      const lang = tag.toLowerCase().split('-')[0]
      if (valid(lang)) return lang
    }
    return 'es'
  }
  function choose(lang, updateURL = true) {
    if (!valid(lang)) return
    try { localStorage.setItem(key, lang) } catch {}
    if (updateURL) {
      const url = new URL(location.href)
      url.searchParams.set('lang', lang)
      history.replaceState(history.state, '', url)
    }
  }
  window.arcovaLocale = Object.freeze({detect, choose})
  document.documentElement.lang = detect() === 'en' ? 'en' : 'es-DO'
})()
