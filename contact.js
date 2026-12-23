(() => {
'use strict'
// Netlify inserts form-name at deploy time. Keep requests separate from the simulated order.
const requestForm = document.querySelector('.request-form')
const requestStatus = requestForm.querySelector('[role=status]')
const requestButton = requestForm.querySelector('button[type=submit]')
const tr = (es, en) => document.documentElement.lang.startsWith('en') ? en : es
window.addEventListener('arcova:lang', () => {
 if (requestStatus.dataset.kind) requestStatus.textContent = tr(requestStatus.dataset.es, requestStatus.dataset.en)
})
function reportRequest(kind, es, en) {
 requestStatus.dataset.kind = kind
 requestStatus.dataset.es = es
 requestStatus.dataset.en = en
 requestStatus.textContent = tr(es, en)
 if (kind !== 'pending') requestStatus.focus()
}
requestForm.addEventListener('submit', async event => {
 event.preventDefault()
 if (requestButton.disabled) return
 const data = new FormData(requestForm)
 if (data.get('form-name') !== requestForm.name) {
  reportRequest('error', 'El formulario aún no está activo. Escríbenos por WhatsApp o correo.', 'This form is not live yet. Please use WhatsApp or email.')
  return
 }
 requestButton.disabled = true
 requestForm.setAttribute('aria-busy', 'true')
 reportRequest('pending', 'Enviando tu solicitud…', 'Sending your request…')
 const controller = new AbortController()
 const timeout = setTimeout(() => controller.abort(), 15000)
 try {
  const response = await fetch('/', {
   method: 'POST', body: new URLSearchParams(data),
   signal: controller.signal, mode: 'same-origin'
  })
  if (!response.ok) throw new Error('Submission not confirmed')
  if (!data.get('bot-field')) window.dispatchEvent(new Event('arcova:lead'))
  requestForm.reset()
  reportRequest('sent', '¡Gracias! Recibimos tu solicitud. Te responderemos por correo.', 'Thank you! We received your request. We’ll get back to you by email.')
 } catch {
  reportRequest('error', 'No pudimos confirmar el envío. Conservamos lo que escribiste aquí. Inténtalo de nuevo o contáctanos por WhatsApp.', 'We couldn’t confirm delivery. Your details are still here. Try again or contact us on WhatsApp.')
 } finally {
  clearTimeout(timeout)
  requestButton.disabled = false
  requestForm.removeAttribute('aria-busy')
 }
})
})()
