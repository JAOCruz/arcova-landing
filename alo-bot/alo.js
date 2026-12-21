'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const bot=$('#bot'),stage=$('.stage'),sample=$('#sample'),film=$('#film'),movie=$('#commercial')
let english=false,seen=true,stop=reduce.matches||!!navigator.connection?.saveData
const tr=(es,en)=>english?en:es
const fields=[['Medida final','Final size'],['Material','Material'],['Diseño','Artwork'],['Fecha solicitada','Requested date']]
const state={answers:[],position:0}
function demo(){
 const p=state.answers,i=state.position,labels=p[0]===0
 const products=[tr('Etiquetas','Labels'),tr('Volantes','Flyers')]
 const sizes=labels?['12 × 8 cm','12 × 12 cm','5 × 5 cm']:['A5','A4','A6']
 const materials=labels?[tr('Vinilo adhesivo','Adhesive vinyl'),tr('Papel adhesivo','Sticker paper')]:[tr('Papel satinado','Glossy paper'),tr('Papel mate','Matte paper')]
 const options=[products,['250','500','1,000','750'],sizes,[...materials,tr('Por definir','Undecided')],[tr('Listo','Ready'),tr('Necesito ayuda','I need help')],[tr('Jueves','Thursday'),tr('Viernes','Friday'),tr('Sin fecha fija','Flexible')]]
 const qa=[
  tr('Imprenta Muestra, ¿en qué podemos servirle?','Sample Print Shop, how can we help you?'),
  tr('¿Qué cantidad quiere cotizar?','How many would you like?'),
  tr('¿Qué tamaño tendrá cada pieza?','What size should each piece be?'),
  tr('¿Qué material le gustaría cotizar?','What material would you like to price?'),
  tr('¿Tiene el diseño listo o necesita ayuda?','Is your artwork ready or do you need help?'),
  tr('¿Para qué día lo necesita?','When do you need it?'),
  tr('Me indicó '+options[1][p[1]]+' '+products[p[0]]?.toLowerCase()+'. ¿Está bien así?','You requested '+options[1][p[1]]+' '+products[p[0]]?.toLowerCase()+'. Is that right?'),
  tr('¿Qué cantidad ponemos en la ficha?','What quantity should I put down?'),
  tr('¡Gracias por llamar! El equipo revisará el precio y la fecha.','Thank you for calling! The team will review the price and delivery date.')
 ]
 const done=i===8
 const element=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e}
 const thread=$('#thread'),choices=$('#choices')
 thread.replaceChildren();choices.replaceChildren()
 const prev=i>0&&i<=6?options[i-1][p[i-1]]:i===7?tr('Cambiar cantidad','Change quantity'):done?options[1][p[1]]+' '+products[p[0]].toLowerCase():''
 if(prev)thread.append(element('small',prev))
 thread.append(element('p',qa[i]))
 const opts=i===6?[tr('Sí, confirmar','Yes, confirm'),tr('Cambiar cantidad','Change quantity')]:i===7?options[1]:options[i]||[]
 function choose(j){
  if(i===6)state.position=j?7:8
  else if(i===7){p[1]=j;state.position=6}
  else{p[i]=j;state.position++}
  demo()
  choices.firstElementChild?.focus({preventScroll:true})
 }
 opts.forEach((opt,j)=>{
  if(i===7&&p[1]===j)return
  const btn=element('button',opt);btn.onclick=()=>choose(j);choices.append(btn)
 })
 if(done){
  const a=element('a',tr('Quiero una demo para mi imprenta ↗','Book a demo for my shop ↗'));a.href='#contacto'
  const reset=element('button',tr('Otro pedido','Try again'));reset.onclick=restart
  choices.append(a,reset)
 }
 $('#step').textContent=Math.min(i+1,7)+'/7'
 $('.progress i').style.width=(Math.min(i+1,7)/7*100)+'%'
 $('#product').textContent=products[p[0]]||tr('Elige un producto','Choose a product')
 $('#number').textContent=options[1][p[1]]||'—'
 if(p.length)$('#mock').dataset.kind=p[0];else delete $('#mock').dataset.kind
 $('#state').textContent=done?tr('Por revisar','Ready for review'):tr('Simulación','Simulation')
 $('#state').toggleAttribute('data-done',done)
 $('#fields').replaceChildren(...fields.map((l,j)=>{
  const row=document.createElement('div')
  row.append(element('dt',tr(...l)),element('dd',options[j+2][p[j+2]]||'—'))
  return row
 }))
 if(!reduce.matches&&window.gsap){
  gsap.from('#thread p,#choices>*',{duration:.36,y:9,opacity:0,stagger:.035,overwrite:true})
  const target=done?'.receipt':i===1?'#mock':i===2||i===6&&p[1]===3?'#number':i>=3&&i<=6?'#fields div:nth-child('+(i-2)+') dd':null
  if(target)gsap.fromTo(target,{scale:.95,opacity:.6},{scale:1,opacity:1,duration:.47,ease:'back.out(2)',overwrite:true})
 }
 if(done&&matchMedia('(max-width:850px)').matches)$('.receipt').scrollIntoView({block:'center'})
}
function restart(){state.answers=[];state.position=0;demo()}
$('#reset').onclick=restart
function language(en){
 english=en
 document.documentElement.lang=en?'en':'es-DO'
 all('a.wordmark').forEach(link=>link.href=en?'/?lang=en':'/?lang=es')
 all('[data-en]').forEach(e=>{e.dataset.es??=e.textContent;e.textContent=en?e.dataset.en:e.dataset.es})
 all('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',String((e.dataset.lang==='en')===en)))
 $('#reset').title=tr('Reiniciar demo','Restart demo');$('#reset').setAttribute('aria-label',$('#reset').title)
 $('#close').setAttribute('aria-label',tr('Cerrar video','Close video'))
 $('.model img').alt=tr('Colibrí de Aló Bot con alas violetas y turquesas','Aló Bot hummingbird with violet and turquoise wings')
 $('nav').setAttribute('aria-label',tr('Secciones','Sections'))
 document.title=tr('Aló Bot · Asistente de voz para imprentas | Arcova','Aló Bot · Voice assistant for print shops | Arcova')
 $('#wa').href='https://wa.me/18096070638?text='+encodeURIComponent(tr('Hola, Arcova. Me interesa probar Aló Bot para mi imprenta.','Hi Arcova, I’d like to try Aló Bot for my print shop.'))
 demo();motionLabel()
}
all('[data-lang]').forEach(b=>b.onclick=()=>{
 language(b.dataset.lang==='en')
 try{localStorage.setItem('arcova-lang',b.dataset.lang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',b.dataset.lang);history.replaceState(null,'',url)
})
all('.step').forEach((b,j)=>b.onclick=()=>{
 all('.step').forEach((v,i)=>v.setAttribute('aria-pressed',String(j===i)))
 all('.visual').forEach((v,i)=>v.hidden=j!==i)
 if(!reduce.matches&&window.gsap)gsap.fromTo(all('.visual')[j],{opacity:0,y:15,scale:.98},{duration:.48,opacity:1,y:0,scale:1,overwrite:true})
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
 sample.pause();film.showModal();sync()
 if(movie.textTracks[0])movie.textTracks[0].mode=english?'showing':'disabled'
 try{await movie.play()}catch{}
}
$('#close').onclick=()=>film.close()
film.onclick=e=>{
 if(e.target===film){const r=film.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)film.close()}}
film.onclose=()=>{movie.pause();sync()}
// Voice traces behind the bird. Time is frozen off screen.
const canvas=$('#ribbon'),ctx=canvas.getContext('2d')
let frame=0,last=0,phase=.8,mx=0,my=0
function paint(){
 if(!ctx)return
 const c=ctx,w=canvas.width,h=canvas.height
 c.clearRect(0,0,w,h);c.save();c.scale(w/1000,h/800)
 const glow=c.createRadialGradient(547,365,5,547,365,390)
 glow.addColorStop(0,'#3121b23a');glow.addColorStop(.52,'#5f23b44b');glow.addColorStop(1,'#202aaf00');c.fillStyle=glow;c.fillRect(0,0,1000,800)
 const gr=c.createLinearGradient(125,350,925,450);gr.addColorStop(0,'#6329dd');gr.addColorStop(.4,'#a17eff');gr.addColorStop(.73,'#408cff');gr.addColorStop(1,'#52f0ff')
 c.strokeStyle=gr
 const layers=window.innerWidth<640?21:36
 for(let i=0;i<layers;i++){
  const q=i/layers
  c.globalAlpha=.15+.28*Math.pow(Math.sin(q*3.14),3);c.lineWidth=.84
  c.beginPath()
  for(let x=0;x<=1010;x+=6){
   const wave=Math.sin(x*.011+phase+q*.91),swirl=Math.sin(x*.016-phase*.65+q*2.8)
   c.lineTo(x,412+(wave*86+swirl*53+q*117-54)*(1-.48*Math.cos((x-551)*.009))+my*25)
  }
  c.stroke()
 }
 c.restore()
}
function size(){
 const ratio=Math.min(devicePixelRatio,innerWidth>850?1.5:1.22)
 canvas.width=Math.round(canvas.clientWidth*ratio);canvas.height=Math.round(canvas.clientHeight*ratio);paint()
}
function tick(t){
 if(t-last>=40){phase+=Math.min(t-last,70)*.00051;last=t;paint()}
 frame=requestAnimationFrame(tick)
}
function motionLabel(){
 $('#motion').setAttribute('aria-label',stop?tr('Reproducir animación','Play animation'):tr('Pausar animación','Pause animation'))
 $('#motion use').setAttribute('href',stop?'#play':'#pause')
}
bot.onplaying=()=>$('.model').classList.add('playing')
bot.onerror=()=>$('.model').classList.remove('playing')
function sync(){
 cancelAnimationFrame(frame);motionLabel()
 if(stop||!seen||document.hidden||film.open){
  bot.pause();if(reduce.matches&&stop)$('.model').classList.remove('playing');return
 }
 if(!bot.src)bot.src=bot.dataset.src
 bot.muted=true
 bot.play().catch(e=>{if(e.name!=='AbortError'){stop=true;bot.pause();motionLabel();cancelAnimationFrame(frame)}})
 frame=requestAnimationFrame(tick)
}
$('#motion').onclick=()=>{stop=!stop;sync()}
new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;sync()}).observe(stage)
document.addEventListener('visibilitychange',sync)
reduce.addEventListener('change',()=>{stop=reduce.matches;sync()})
new ResizeObserver(size).observe(canvas)
let saved
try{saved=localStorage.getItem('arcova-lang')}catch{}
language((new URLSearchParams(location.search).get('lang')||saved||'es')==='en')
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 const mm=gsap.matchMedia()
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out',duration:.76}}).from('.pitch>*',{y:18,opacity:0,stagger:.062,clearProps:'transform,opacity'}).from('.soundbar',{y:12,opacity:0},.35)
  for(const e of all('.lead,.explainer,.questions,footer h2'))gsap.from(e,{y:28,opacity:0,duration:.75,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 94%',once:true},clearProps:'transform,opacity'})
  const move=e=>{
   if(stop||e.pointerType!=='mouse')return
   const r=stage.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5
   gsap.to('.model',{x:mx*28,y:my*21,rotation:mx*4,duration:.55,overwrite:true})
  }
  const reset=()=>{mx=my=0;gsap.to('.model',{x:0,y:0,rotation:0,duration:.7,overwrite:true})}
  stage.addEventListener('pointermove',move);stage.addEventListener('pointerleave',reset)
  return ()=>{stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',reset)}
 })
}
