'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const film=$('#film'),movie=$('#commercial')
let english=false
const tr=(es,en)=>english?en:es
const recordings={"restaurante":{"length":48.732,"wave":[87,90,100,82,87,86,85,0,77,72,80,64,20,77,69,93,85,83,95,49,94,74,7,92,86,89,91,72,77,73,93,92,78,89,55,92,93,85,26,95,78,4,72,83,84,72,69,75,93,3,85,79,32,82,48,87,77,88,94,81,70,84,96,78,82,1,79,85,87,1,46,36,17,88,90,95,8,78,83,76,91,35,92,60,80,11,94,71],"lines":[[0.3,true,"Restaurante La Terraza, buenas. ¿En qué le puedo ayudar?"],[4.42,false,"Quisiera reservar una mesa para cuatro esta noche."],[7.52,true,"Con gusto. Déjeme revisar la disponibilidad de hoy."],[11.26,false,"A las ocho, por favor."],[12.87,true,"Perfecto, a las ocho. Tenemos mesas en el salón, en la terraza y junto a los ventanales. ¿Dónde prefiere sentarse?"],[21.54,false,"Junto a la ventana, por favor."],[23.43,true,"Muy bien. Le reservo la mesa dos, junto a los ventanales. ¿A nombre de quién?"],[29.32,false,"A nombre de Pérez."],[30.88,true,"Listo, mesa para cuatro a las ocho, junto a la ventana, a nombre de Pérez. ¿Algo más en lo que le pueda ayudar?"],[38.81,false,"No, eso es todo. Gracias."],[40.74,true,"A usted, señor Pérez. Le enviaremos un recordatorio por WhatsApp. ¡Que disfrute su noche, hasta pronto!"]]},"salon":{"length":56.941,"wave":[86,91,76,83,72,82,16,79,52,11,78,86,92,95,84,85,85,93,89,84,80,89,86,71,1,94,84,83,83,90,85,7,89,84,100,99,86,98,97,20,60,12,83,87,89,88,93,80,86,9,90,85,85,96,82,97,72,62,3,97,97,87,87,95,1,95,43,92,97,90,85,81,94,86,73,91,85,86,92,81,68,75,92,96,85,85,85,93],"lines":[[0.3,true,"Salón Estilo, buenas. ¿En qué le puedo ayudar?"],[4.47,false,"Quiero una cita para esta semana."],[6.59,true,"Con gusto. ¿Qué servicio le interesa? Tenemos corte, corte con barba, tinte y uñas en gel."],[14.61,false,"Corte con barba."],[16.12,true,"Perfecto, son seiscientos pesos y toma unos cuarenta y cinco minutos. ¿Tiene preferencia de estilista? Están Yoel, Karla y Miguel."],[25.96,false,"Con Yoel."],[27.2,true,"Muy bien, con Yoel. Déjeme revisar su agenda."],[30.66,false,"¿Tiene algo por la tarde?"],[32.41,true,"Para ese día tengo a las tres o a las cinco de la tarde. ¿Cuál le conviene?"],[37,false,"A las tres."],[38.33,true,"Perfecto, a las tres de la tarde. ¿A nombre de quién?"],[42.03,false,"Carlos Mejía."],[43.55,true,"Listo, Carlos, cita confirmada con Yoel. Le enviaré un recordatorio por WhatsApp. ¿Algo más en lo que le pueda ayudar?"],[51.94,false,"No, eso es todo."],[53.41,true,"A usted, Carlos. ¡Que tenga un buen día, lo esperamos!"]]},"farmacia":{"length":60.424,"wave":[93,92,85,64,85,89,81,83,76,48,58,93,57,87,90,90,100,84,85,94,85,89,94,6,88,65,93,90,78,80,73,57,62,75,77,76,85,94,89,86,93,31,91,93,95,38,80,80,91,86,85,79,70,65,19,71,88,69,89,94,84,81,9,79,71,84,27,95,87,85,90,90,81,87,93,86,87,91,86,98,94,51,44,3,90,91,89,72],"lines":[[0.3,true,"Farmacia Vida, buenas. ¿En qué le puedo ayudar?"],[4.65,false,"Buenas, ¿tienen ibuprofeno de cuatrocientos?"],[7.42,true,"Sí, tenemos. Tengo el genérico a ciento veinte pesos la caja de veinte, y el de marca a doscientos sesenta. ¿Cuál prefiere?"],[16.51,false,"El genérico, por favor."],[18.26,true,"Perfecto, lo agrego a su pedido. ¿Algo más?"],[21.54,false,"Sí, un suero oral."],[23.06,true,"Tengo suero oral sabor uva y sabor manzana, a noventa y cinco pesos. ¿Cuál le gusta?"],[30.34,false,"El de uva."],[31.62,true,"Listo. ¿Lo recoge en la farmacia o se lo enviamos por delivery?"],[35.88,false,"Por delivery, por favor."],[37.68,true,"Con gusto. El envío son cien pesos. ¿A qué dirección se lo llevamos?"],[43.42,false,"Calle Principal número doce, en Naco."],[46.15,true,"Perfecto. Su pedido llega en unos treinta y cinco minutos. El total es trescientos quince pesos. ¿Algo más en lo que le pueda ayudar?"],[55.93,false,"No, eso es todo, gracias."],[57.68,true,"A usted. ¡Que se mejore, hasta pronto!"]]}}
const examples={
 restaurante:{business:'Restaurante La Terraza',title:['Reserva de mesa','Table reservation'],
 fields:[
 [6.45,'Personas','Party size','4 personas','4 people'],[7,'Día','Day','Hoy','Today'],[12.3,'Hora','Time','8:00 p. m.','8:00 PM'],[22.8,'Ubicación','Seating','Junto a la ventana','Window seat'],[26.1,'Mesa','Table','02','02'],[30.35,'Nombre','Name','Pérez','Pérez']],
 en:['La Terraza Restaurant, hello. How can I help you?', 'I’d like to book a table for four tonight.', 'Of course. Let me check availability for today.', 'At eight, please.', 'Great, eight o’clock. We have tables inside, on the terrace and by the windows. Where would you like to sit?', 'By the window, please.', 'All right, I’ll reserve table two by the windows. What name should I put it under?', 'Pérez.', 'All set, a table for four at eight by the window, under Pérez. Is there anything else I can help with?', 'No, that’s all. Thank you.', 'You’re welcome, Mr. Pérez. We’ll send you a reminder on WhatsApp. Enjoy your evening. Goodbye!']},
 salon:{business:'Salón Estilo',title:['Ficha de cita','Appointment details'],
 fields:[
 [6.05,'Fecha','Date','Esta semana','This week'],[15.55,'Servicio','Service','Corte y barba','Haircut & beard'],[18.55,'Precio','Price','RD$600','RD$600'],[20.9,'Duración','Duration','45 min','45 min'],[26.7,'Estilista','Stylist','Yoel','Yoel'],[37.8,'Hora','Time','3:00 p. m.','3:00 PM'],[43.05,'Nombre','Name','Carlos Mejía','Carlos Mejía']],
 en:['Salón Estilo, hello. How can I help you?', 'I’d like an appointment this week.', 'Of course. Which service? We offer haircuts, haircuts with beard trims, coloring and gel nails.', 'A haircut and beard trim.', 'Great. That’s 600 pesos and it takes about 45 minutes. Do you have a preferred stylist? We have Yoel, Karla and Miguel.', 'Yoel, please.', 'Great, Yoel. Let me check his schedule.', 'Is there anything in the afternoon?', 'That day I have three or five in the afternoon. Which works better?', 'Three.', 'Perfect, three in the afternoon. What name should I use?', 'Carlos Mejía.', 'All set, Carlos. Your appointment with Yoel is confirmed. I’ll send a WhatsApp reminder. Anything else?', 'No, that’s all.', 'Thank you, Carlos. Have a great day. See you soon!']},
 farmacia:{business:'Farmacia Vida',title:['Ficha de pedido','Order details'],
 fields:[
 [6.9,'Producto','Product','Ibuprofeno 400 mg','Ibuprofen 400 mg'],[17.75,'Presentación','Option','Genérico · 20 uds.','Generic · 20 units'],[22.55,'Segundo artículo','Second item','Suero oral','Oral electrolyte drink'],[31.1,'Sabor','Flavor','Uva','Grape'],[37.2,'Entrega','Delivery','A domicilio','Home delivery'],[45.65,'Dirección','Address','Calle Principal 12, Naco','12 Calle Principal, Naco'],[52.7,'Total','Total','RD$315','RD$315']],
 en:['Farmacia Vida, hello. How can I help you?', 'Hi, do you have ibuprofen 400?', 'Yes. The generic is 120 pesos for a box of 20 and the brand name is 260. Which do you prefer?', 'Generic, please.', 'Perfect, I’ll add that. Anything else?', 'Yes, an oral electrolyte drink.', 'We have grape and apple for 95 pesos. Which would you like?', 'Grape.', 'Will you pick it up or would you like delivery?', 'Delivery, please.', 'Of course. Delivery is 100 pesos. What’s the address?', '12 Calle Principal in Naco.', 'Great. Your order will arrive in about 35 minutes. The total is 315 pesos. Anything else I can help with?', 'No, that’s all, thanks.', 'You’re welcome. Feel better soon. Goodbye!']}
}
const call=$('#call'),play=$('#playCall'),seek=$('#seek'),sound=$('#soundToggle')
const oldNames={barberia:'salon',restaurant:'restaurante',barber:'salon'}
const requested=new URLSearchParams(location.search).get('sector')
let sector=Object.hasOwn(examples,requested)?requested:Object.hasOwn(oldNames,requested)?oldNames[requested]:'restaurante'
let drawn='',frame=0, ticket=[], active=-1, seq=0, previewTime=null
function clock(t){
 const s=Math.floor(t)
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
}
function el(tag,text){
 const e=document.createElement(tag)
 e.textContent=text
 return e
}
function buttons(){
 const go=call.paused||call.ended
 play.querySelector('use').setAttribute('href',go?'#play':'#pause')
 play.querySelector('span').textContent=call.ended?tr('Repetir','Replay'):go?(call.currentTime>.2?tr('Seguir','Resume'):tr('Escuchar','Play')):tr('Pausar','Pause')
 sound.setAttribute('aria-label',call.muted?tr('Activar sonido','Unmute'):tr('Silenciar','Mute'))
 sound.title=sound.getAttribute('aria-label')
 sound.classList.toggle('quiet',call.muted)
}
function updateTime(){
 const info=recordings[sector],cfg=examples[sector]
 const at=previewTime??(call.ended?info.length:call.currentTime)
 const mark=sector+'/'+Math.round(at*20)+'/'+call.ended
 if(mark===drawn)return
 drawn=mark
 let n=0
 while(n+1<info.lines.length&&info.lines[n+1][0]<=at)n++
 if(n!==active){
  active=n
  const [,agent,text]=info.lines[n]
  $('#speaker').textContent=agent?'Daniela':tr('Cliente','Caller')
  $('#speaker').classList.toggle('customer',!agent)
  $('#caption').textContent=tr(text,cfg.en[n])
 }
 const count=ticket.reduce((sum,[row,t])=>{
  row.classList.toggle('revealed',at>=t)
  return sum+(at>=t?1:0)
 },0)
 const end=at>=info.length-.05
 const label=end?tr('Completada','Complete'):count+' / '+ticket.length
 if($('#status').textContent!==label){
  $('#status').textContent=label
  $('#status').classList.toggle('complete',end)
 }
 const time=clock(at)+' / '+clock(info.length)
 if($('#callTime').textContent!==time){
  $('#callTime').textContent=time
  seek.setAttribute('aria-valuetext',time)
 }
 if(previewTime===null)seek.value=at
 const bars=$('#bars').children
 for(let j=0;j<bars.length;j++){
  const pct=Math.min(1,Math.max(0,at/info.length*bars.length-j))*100+'%'
  if(bars[j].style.getPropertyValue('--pct')!==pct)bars[j].style.setProperty('--pct',pct)
 }
}
function build(){
 const info=recordings[sector],cfg=examples[sector]
 all('[data-sector]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sector===sector)))
 $('#business').textContent=cfg.business
 $('#ticketName').textContent=tr(...cfg.title)
 ticket=cfg.fields.map(([t,es,en,value,translation])=>{
  const row=document.createElement('div')
  row.append(el('dt',tr(es,en)),el('dd',tr(value,translation)))
  return [row,t]
 })
 $('#fields').replaceChildren(...ticket.map(([r])=>r))
 $('#transcriptLines').replaceChildren(...info.lines.map(([,agent,text],i)=>{
  const li=document.createElement('li')
  li.append(el('b',agent?'Daniela':tr('Cliente','Caller')),el('span',tr(text,cfg.en[i])))
  return li
 }))
 $('#bars').replaceChildren(...info.wave.map(h=>{
  const bar=document.createElement('i')
  bar.style.height=Math.max(8,h)+'%'
  return bar
 }))
 seek.max=info.length
 seek.setAttribute('aria-label',tr('Posición de la llamada','Call position'))
 active=-1;drawn=''
 buttons();updateTime()
}
function choose(next){
 seq++
 call.pause()
 call.preload="none"
 sector=next
 previewTime=null
 $('#problem').hidden=true
 const file='media/llamadas/'+sector+'.mp3'
 $('#mp3').href=file
 call.src=file
 $('.transcript').open=false
 build()
}
function playCall(){
 const token=++seq
 if(call.ended)call.currentTime=0
 if(call.error)call.load()
 $('#problem').hidden=true
 call.play().catch(err=>{
  if(token!==seq||err.name==='AbortError')return
  $('#problem').hidden=false
  buttons()
 })
}
function tick(){
 updateTime()
 if(!call.paused)frame=requestAnimationFrame(tick)
}
call.onplaying=()=>{cancelAnimationFrame(frame);buttons();tick()}
call.onplay=buttons
call.onpause=call.onended=()=>{cancelAnimationFrame(frame);buttons();updateTime()}
call.ontimeupdate=call.onseeked=updateTime
call.onerror=()=>{$('#problem').hidden=false;buttons()}
play.onclick=()=>call.paused?playCall():call.pause()
sound.onclick=()=>{call.muted=!call.muted;buttons()}
function jump(){
 const t=Number(seek.value)
 if(call.readyState<1){
  previewTime=t
  if(call.preload==='none'){call.preload='metadata';call.load()}
 }else call.currentTime=t
 updateTime()
}
call.onloadedmetadata=()=>{
 if(previewTime===null)return
 const t=previewTime;previewTime=null;call.currentTime=t;updateTime()
}
seek.oninput=jump
function replaceURL(key,value){
 const url=new URL(location.href)
 url.searchParams.set(key,value)
 history.replaceState(null,'',url)
}
all('[data-sector]').forEach(b=>b.onclick=()=>{
 const next=b.dataset.sector
 if(next===sector)return
 const running=!call.paused
 choose(next)
 replaceURL('sector',sector)
 if(running)playCall()
})
all('[data-open]').forEach(link=>link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 const key=link.dataset.open
 if(key&&key!==sector)choose(key)
 call.muted=false
 playCall()
 const url=new URL(location.href)
 url.hash='demo';url.searchParams.set('sector',sector)
 history.replaceState(null,'',url)
 $('#playerTop').scrollIntoView({behavior:'instant',block:'center'})
 play.focus({preventScroll:true})
})
// Fixed display reference. The published prices are denominated in DOP.
function showCurrency(code){
 const usd=code==='USD'
 for(const el of all('#planes [data-dop]')){
  const dop=Number(el.dataset.dop)
  el.textContent=(usd?'US$':'RD$')+(usd?Math.round(dop/63.5):dop).toLocaleString('en-US')
 }
 for(const button of all('.aloCurrency button')){
  button.setAttribute('aria-pressed',String(button.dataset.currency===code))
 }
 $('#exchangeNote').hidden=!usd
}
for(const button of all('.aloCurrency button'))button.onclick=()=>showCurrency(button.dataset.currency)
function language(en){
 showCurrency(en?'USD':'DOP')
 english=en
 document.documentElement.lang=en?'en':'es-DO'
 all('a.wordmark').forEach(link=>link.href='/?lang='+tr('es','en'))
 all('[data-en]').forEach(e=>{e.dataset.es??=e.textContent;e.textContent=en?e.dataset.en:e.dataset.es})
 all('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.lang===(en?'en':'es'))))
 $('#close').setAttribute('aria-label',tr('Cerrar video','Close video'))
 const desc=document.querySelector('meta[name="description"]')
 desc.dataset.es??=desc.content
 desc.content=tr(desc.dataset.es,'See how Daniela handles appointments, orders and quotes. Listen to a sample call or try a WhatsApp conversation.')
 document.title=tr('Aló Bot · Voz y WhatsApp para tu negocio | Arcova','Aló Bot · Voice and WhatsApp for your business | Arcova')
 $('#wa').href='https://wa.me/18096070638?text='+encodeURIComponent(tr('Hola, Arcova. Me gustaría coordinar una reunión para probar Aló Bot en vivo.','Hi Arcova, I’d like to schedule a live demo of Aló Bot.'))
 window.dispatchEvent(new Event('arcova:lang'))
 build();motionLabel()
 document.dispatchEvent(new Event('alo-language'))
}
all('[data-lang]').forEach(b=>b.onclick=()=>{
 language(b.dataset.lang==='en')
 window.arcovaLocale.choose(b.dataset.lang)
})
$('#watch').onclick=async()=>{
 call.pause();film.showModal()
 if(movie.textTracks[0])movie.textTracks[0].mode=english?'showing':'disabled'
 try{await movie.play()}catch{}
}
$('#close').onclick=()=>film.close()
film.onclick=e=>{
 if(e.target===film){const r=film.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)film.close()}
}
film.onclose=()=>movie.pause()
window.addEventListener('pagehide',()=>{call.pause();movie.pause()})
const floating=$('#floating'), motion=$('#motion'), opening=$('.opening')
const scenes=all('.illustration video'), sceneMotion=$('#sceneMotion'), features=$('#funciones')
const onscreen=new Set()
let animate=!reduce.matches&&!navigator.connection?.saveData
function motionLabel(){
 for(const button of [motion,sceneMotion]){
  button.querySelector('span').textContent=animate?tr('Pausar animación','Pause animation'):tr('Activar animación','Play animation')
  button.querySelector('use').setAttribute('href',animate?'#pause':'#play')
 }
 for(const area of [opening,features])area.classList.toggle('still',!animate)
}
function sync(){
 motionLabel()
 for(const video of [floating,...scenes]){
  if(video.dataset.still||!animate||!onscreen.has(video)||document.hidden||film.open){video.pause();continue}
  if(!video.src)video.src=video===floating?'media/alo.mp4':video.dataset.src
  video.muted=true
  if(video.paused)video.play().catch(e=>{
   if(e.name==='NotAllowedError'){animate=false;sync()}
  })
 }
}
for(const button of [motion,sceneMotion]){
 button.hidden=false
 button.onclick=()=>{animate=!animate;sync()}
}
reduce.addEventListener('change',()=>{animate=!reduce.matches&&!navigator.connection?.saveData;sync()})
const view=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const v=entry.target===floating?floating:entry.target.querySelector('video')
  if(entry.isIntersecting&&entry.intersectionRatio>=.25)onscreen.add(v)
  else onscreen.delete(v)
 }
 sync()
},{threshold:[0,.25]})
aquarium(features)
for(const video of scenes)prepareArm(video)
for(const video of [floating,...scenes]){
 if(video===floating) video.onerror=()=>{video.hidden=true;const i=new Image();i.alt='';i.src=video.poster;i.style.cssText='width:100%;display:block;mix-blend-mode:multiply';video.after(i);view.unobserve(video);onscreen.delete(video)}
 view.observe(video===floating?video:video.parentElement)
}
document.addEventListener('visibilitychange',sync)
film.addEventListener('close',sync)
film.addEventListener('toggle',sync)

choose(sector)
language(window.arcovaLocale.detect()==='en')
$('.private a').onclick=()=>{$('#privada').open=true}
if(location.hash==='#privada')$('#privada').open=true
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out',duration:.56}})
   .from('.pitch h1 span,.try',{y:12,opacity:0,stagger:.055,clearProps:'transform,opacity'})

  for(const e of all('.copy,.lead,.questions,footer h2')){
   gsap.from(e,{y:16,opacity:0,duration:.5,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 95%',once:true},clearProps:'transform,opacity'})
  }
 })
}
