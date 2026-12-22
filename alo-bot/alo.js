'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sample=$('#sample'),film=$('#film'),movie=$('#commercial')
let english=false
const tr=(es,en)=>english?en:es
const sectors = new Map([['barberia','barber'],['restaurante','restaurant'],['imprenta','print']])
let sector=sectors.get(new URLSearchParams(location.search).get('sector')) || 'barber'
let answers=[], done=false
// Only choice indices are kept in memory. Rebuild the copy when the language changes.
function scenario(){
 const day=[tr('Jueves','Thursday'),tr('Viernes','Friday'),tr('Sábado','Saturday')]
 const when=[tr('Día','Day'),tr('¿Para qué día?','Which day?'),day]
 const time=[tr('Hora','Time'),tr('¿A qué hora le conviene?','What time works for you?'),['10:00 a. m.','2:00 p. m.','5:30 p. m.']]
 const name=[tr('A nombre de','Name'),tr('¿A nombre de quién lo anoto?','What name should I put down?'),['Ana','Luis','María']]
 if(sector==='barber')return {
  title:tr('Barbería Central','Central Barbershop'),id:'BA–001',type:tr('Solicitud de cita','Appointment request'),
  steps:[
   [tr('Servicio','Service'),tr('Barbería Central, ¿qué servicio le gustaría reservar?','Central Barbershop, what would you like to book?'),[tr('Corte','Haircut'),tr('Barba','Beard trim'),tr('Corte y barba','Haircut & beard')]],
   when,time,[tr('Barbero','Barber'),tr('¿Con quién prefiere atenderse?','Who would you prefer?'),['Joel','Pedro',tr('Sin preferencia','Anyone')]],name
  ]}
 if(sector==='restaurant')return {
  title:tr('Restaurante Palma','Palma Restaurant'),id:'RE–001',type:tr('Pedido para llevar','Takeout order'),
  steps:[
   [tr('Plato','Dish'),tr('Restaurante Palma, ¿qué desea pedir para llevar?','Palma Restaurant, what would you like for takeout?'),[tr('Pollo al horno','Roast chicken'),tr('Pasta al pesto','Pesto pasta')]],
   [tr('Cantidad','Quantity'),tr('¿Cuántas porciones?','How many servings?'),['1','2','3','4']],
   [tr('Bebida','Drink'),tr('¿Le agregamos algo de beber?','Would you like a drink?'),[tr('Limonada','Lemonade'),tr('Agua','Water'),tr('Sin bebida','No drink')]],
   [tr('Recogida','Pickup'),tr('¿A qué hora pasaría a buscarlo?','What time would you like to pick it up?'),['12:30 p. m.','1:00 p. m.','2:00 p. m.']],name
  ]}
 const labels=answers[0]===0
 const materials=labels?[tr('Vinilo adhesivo','Adhesive vinyl'),tr('Papel adhesivo','Sticker paper')]:[tr('Papel satinado','Glossy paper'),tr('Papel mate','Matte paper')]
 return {title:tr('Imprenta Muestra','Sample Print Shop'),id:'IM–001',type:tr('Solicitud de cotización','Quote request'),
  steps:[
   [tr('Producto','Product'),tr('Imprenta Muestra, ¿en qué podemos servirle?','Sample Print Shop, how can we help you?'),[tr('Etiquetas','Labels'),tr('Volantes','Flyers')]],
   [tr('Cantidad','Quantity'),tr('¿Qué cantidad quiere cotizar?','How many would you like?'),['250','500','1,000','750']],
   [tr('Medida final','Final size'),tr('¿Qué tamaño tendrá cada pieza?','What size should each piece be?'),labels?['12 × 8 cm','12 × 12 cm','5 × 5 cm']:['A5','A4','A6']],
   [tr('Material','Material'),tr('¿En qué material?','Which material?'),[...materials,tr('Por definir','Undecided')]],
   [tr('Diseño','Artwork'),tr('¿Tiene el diseño listo o necesita ayuda?','Is your artwork ready or do you need help?'),[tr('Listo','Ready'),tr('Necesito ayuda','I need help')]],
   [tr('Fecha solicitada','Requested date'),tr('¿Para qué día lo necesita?','When do you need it?'),[...day,tr('Sin fecha fija','Flexible')]]
  ]}
}
function element(tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 return el
}
function demo(){
 const {title,type,steps,id}=scenario()
 const i=answers.length,total=steps.length
 const selected=steps.map((step,j)=>step[2][answers[j]])
 const choices=$('#choices'),thread=$('#thread')
 const action=(text,fn)=>{
  const b=element('button',text)
  b.onclick=()=>{
   if(fn()===false)return
   demo()
   choices.firstElementChild?.focus({preventScroll:true})
   if(done&&matchMedia('(max-width:900px)').matches)$('.receipt').scrollIntoView({block:'center'})
  }
  choices.append(b)
 }
 all('[data-sector]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sector===sector)))
 $('#business').textContent=title
 $('#ticketName').textContent=type
 $('#ticketID').textContent=id
 thread.replaceChildren()
 choices.replaceChildren()
 if(done){
  thread.append(element('p',tr('¡Gracias por llamar! El equipo revisará su solicitud.','Thanks for calling! The team will review your request.')))
  const link=element('a',tr('Pedir una demo ↗','Book a demo ↗'))
  link.href='#contacto'
  choices.append(link)
  action(tr('Probar otra vez','Try again'),clearDemo)
 }else if(i===total){
  thread.append(element('p',selected.join(' · ')+tr('. ¿Lo anoté bien?','. Is that right?')))
  action(tr('Sí, confirmar','Yes, confirm'),()=>{done=true})
  if(sector!=='barber')action(tr('Cambiar cantidad','Change quantity'),()=>{
   const current=answers[1]
   choices.replaceChildren()
   thread.replaceChildren(element('p',steps[1][1]))
   steps[1][2].forEach((n,j)=>{if(j!==current)action(n,()=>{answers[1]=j})})
   choices.firstElementChild.focus({preventScroll:true})
   return false
  })
 }else{
  if(i)thread.append(element('small',selected[i-1]))
  thread.append(element('p',steps[i][1]))
  steps[i][2].forEach((opt,j)=>action(opt,()=>answers.push(j)))
 }
 if(i&&!done)action(tr('Atrás','Back'),()=>answers.pop())
 $('#step').textContent=(i+1)+'/'+(total+1)
 $('.progress i').style.width=((i+1)/(total+1)*100)+'%'
 $('#number').textContent=selected[0]||'—'
 $('#product').textContent=steps[0][0]
 $('#state').textContent=done?tr('Por revisar','Ready for review'):tr('Simulación','Simulation')
 $('#state').toggleAttribute('data-done',done)
 $('#fields').replaceChildren(...steps.slice(1).map(([label],j)=>{
  const row=document.createElement('div')
  row.append(element('dt',label),element('dd',selected[j+1]||'—'))
  return row
 }))
 if(!reduce.matches&&window.gsap)gsap.from('#thread p,#choices>*',{duration:.23,y:5,opacity:0,stagger:.02,overwrite:true})
}
function clearDemo(){answers=[];done=false}
function restart(){clearDemo();demo()}
$('#reset').onclick=restart
all('[data-sector],[data-open]').forEach(b=>b.onclick=()=>{
 const next=b.dataset.sector||b.dataset.open
 if(next===sector)return
 sector=next
 const url=new URL(location.href)
 url.searchParams.set('sector',[...sectors].find(([,key])=>key===sector)[0])
 history.replaceState(null,'',url)
 restart()
})
function language(en){
 english=en
 document.documentElement.lang=en?'en':'es-DO'
 all('a.wordmark').forEach(link=>link.href=en?'/?lang=en':'/?lang=es')
 all('[data-en]').forEach(e=>{e.dataset.es??=e.textContent;e.textContent=en?e.dataset.en:e.dataset.es})
 all('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',String((e.dataset.lang==='en')===en)))
 $('#reset').title=tr('Reiniciar demo','Restart demo')
 $('#reset').setAttribute('aria-label',$('#reset').title)
 $('#close').setAttribute('aria-label',tr('Cerrar video','Close video'))
 document.title=tr('Aló Bot · Asistente de voz para tu negocio | Arcova','Aló Bot · Voice assistant for your business | Arcova')
 $('#wa').href='https://wa.me/18096070638?text='+encodeURIComponent(tr('Hola, Arcova. Me interesa probar Aló Bot para mi negocio.','Hi Arcova, I’d like to try Aló Bot for my business.'))
 demo()
 soundState()
 window.dispatchEvent(new Event('arcova:lang'))
}
all('[data-lang]').forEach(b=>b.onclick=()=>{
 language(b.dataset.lang==='en')
 try{localStorage.setItem('arcova-lang',b.dataset.lang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',b.dataset.lang);history.replaceState(null,'',url)
})
// One shared, pre-recorded greeting. No microphone or external requests.
for(let j=0;j<16;j++){
 const bar=document.createElement('i')
 bar.style.height=4+Math.round(Math.abs(Math.sin(j*1.35)*Math.cos(j*.23))*16)+'px'
 bar.style.setProperty('--d',(-.08*j)+'s');$('#meter').append(bar)
}
$('#listen').onclick=async()=>{
 if(!sample.paused){sample.pause();return}
 sample.currentTime=0
 try{await sample.play()}catch{$('#audioText').textContent=tr('Audio no disponible.','Audio unavailable.')}
}
function soundState(){
 $('#listen').setAttribute('aria-pressed',String(!sample.paused))
 $('#listen use').setAttribute('href',sample.paused?'#sound':'#pause')
 $('#audioText').textContent=sample.paused?'':tr('«Imprenta Muestra, ¿en qué podemos servirle?»','“Sample Print Shop, how can we help you?”')
}
sample.onplay=sample.onpause=sample.onended=soundState
$('#watch').onclick=async()=>{
 sample.pause();film.showModal()
 if(movie.textTracks[0])movie.textTracks[0].mode=english?'showing':'disabled'
 try{await movie.play()}catch{}
}
$('#close').onclick=()=>film.close()
film.onclick=e=>{
 if(e.target===film){const r=film.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)film.close()}}
film.onclose=()=>{movie.pause()}
let saved
try{saved=localStorage.getItem('arcova-lang')}catch{}
language((new URLSearchParams(location.search).get('lang')||saved||'es')==='en')
$('.private a').onclick=()=>{$('#privada').open=true}
if(location.hash==='#privada')$('#privada').open=true
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out',duration:.56}})
   .from('.pitch h1 span,.try',{y:12,opacity:0,stagger:.055,clearProps:'transform,opacity'})
  for(const node of all('.spark')){
   gsap.to(node,{opacity:.92,duration:.42,repeat:3,yoyo:true,scrollTrigger:{trigger:node,start:'top 88%',once:true}})
  }
  for(const e of all('.feature,.lead,.questions,footer h2')){
   gsap.from(e,{y:16,opacity:0,duration:.5,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 95%',once:true},clearProps:'transform,opacity'})
  }
 })
}
