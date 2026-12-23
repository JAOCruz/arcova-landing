'use strict'
const $=s=>document.querySelector(s), docs=document.body.classList.contains('docs')
const en=window.arcovaLocale.detect()==='en', t=(a,b)=>en?b:a
document.documentElement.lang=t('es-DO','en')
const product=docs?'Documentos':'Cotiza', other=docs?'Cotiza':'Documentos'
const lang='?lang='+t('es','en')
const local=!['arcovaco.com','www.arcovaco.com'].includes(location.hostname)
const heading=docs?t(['Tus archivos,','tus datos,','en orden.'],['Your files,','your data,','organized.']):t(['Tus precios,','tus reglas,','al instante.'],['Your prices,','your rules,','in seconds.'])
const lead=docs?t('De facturas a reservas y órdenes de servicio. Extrae los datos que tu negocio necesita, revísalos y expórtalos.','From invoices to bookings and work orders. Extract the data your business needs, review it and export it.'):t('Convierte tus tarifas en una calculadora para tus clientes. Cotiza productos, servicios o alquileres con tus propias reglas.','Turn your rates into a customer calculator. Quote products, services or rentals using your own rules.')
document.title=product+t(' por Arcova · Demo y planes',' by Arcova · Demo and plans')
document.querySelector('meta[name="description"]').content=lead
const trial=docs?t('Probar lectura','Try a review'):t('Probar calculadora','Try calculator')
const action=t('Pedir demo','Book demo'),plans=t('Planes','Plans')
const questions=docs?[
[t('¿Puedo subir mis documentos?','Can I upload my documents?'),t('Las muestras usan documentos ficticios. Para el piloto acordamos un formato y trabajamos con ejemplos sin datos personales.','These samples use fictional documents. For the pilot we agree on a format and use examples without personal data.')],
[t('¿Quién confirma la lectura?','Who verifies the data?'),t('Tu equipo revisa los campos y corrige diferencias antes de exportar. En el piloto medimos los aciertos por campo con 20 ejemplos.','Your team reviews and corrects fields before export. The pilot measures accuracy per field on 20 examples.')],
[t('¿Se conecta a mi sistema?','Can it connect to my system?'),t('Primero verificamos la API y los permisos. El plan Integrado contempla una conexión.','We check the API and permissions first. The Integrated plan covers one connection.')]]:[
[t('¿Puedo usar mi hoja de cálculo?','Can I use my spreadsheet?'),t('Sí. Revisamos contigo fórmulas, unidades y redondeos. Antes de activar la calculadora comparamos diez resultados con tu hoja aprobada.','Yes. We review formulas, units and rounding with you and test ten results against your approved spreadsheet before launch.')],
[t('¿Y si el precio depende de una visita?','What if I need a site visit?'),t('Cotiza también puede recopilar los datos y dejar el precio en manos de tu equipo. La recepción de solicitudes sin cálculo empieza en RD$18,000 o US$550.','Cotiza can collect project details and leave pricing to your team. Request intake without a calculator starts at RD$18,000 or US$550.')],
[t('¿Funciona con Aló Bot?','Can I use it with Aló Bot?'),t('Podemos evaluar una conexión con Daniela para recoger solicitudes por llamada o WhatsApp. La integración se cotiza por separado.','We can scope a connection with Daniela for phone or WhatsApp requests. This integration is quoted separately.')]]
const prices=docs?[
[t('Piloto','Pilot'),55000,1600,0,0,t(['1 formato y hasta 8 campos','20 documentos de ejemplo','Informe de errores por campo'],['1 format and up to 8 fields','20 sample documents','Field accuracy report'])],
[t('Equipo','Team'),125000,3800,6500,199,t(['Hasta 3 formatos y 2 roles','Bandeja de revisión','Exportación a CSV'],['Up to 3 formats and 2 roles','Review queue','CSV export'])],
[t('Integrado','Integrated'),250000,7500,13500,450,t(['Hasta 5 formatos y una API','Detección de duplicados','Historial de aprobaciones'],['Up to 5 formats and one API','Duplicate detection','Approval history'])]]:[
[t('Básico','Basic'),25000,750,1500,49,t(['Un producto o servicio','Hasta 5 datos de entrada','Estimado en pantalla'],['One product or service','Up to 5 inputs','On-screen estimate'])],
[t('Profesional','Professional'),60000,1800,3500,119,t(['Hasta 3 categorías y 10 reglas','Tarifario editable','PDF con tu marca y formulario'],['Up to 3 categories and 10 rules','Editable rates','Branded PDF and inquiry form'])],
[t('Integrado','Integrated'),150000,4500,8500,280,t(['Una conexión con tu CRM o ERP','Dos perfiles de usuario','Historial y control de descuentos'],['One CRM or ERP connection','Two user roles','History and discount review'])]]
const field=(label,id,val,extra='')=>`<label>${label}<input type="number" id="${id}" required value="${val}" min="1" max="1000" step="1" ${extra}></label>`
const line=(a,b)=>`<div class="line"><span>${a}</span><b>${b}</b></div>`
const sectors=docs?[
 ['taller',t('Taller','Repair shop'),t('Orden de servicio','Service order'),'OT-412',[
 [t('Vehículo','Vehicle'),'SUV-24'],[t('Servicio','Service'),t('Cambio de aceite','Oil change')],[t('Kilometraje','Odometer'),'48520','48250'],[t('Bahía','Bay'),'B-04']]],
 ['hotel',t('Hotel','Hotel'),t('Reserva de grupo','Group booking'),'RS-185',[
 [t('Entrada','Check-in'),'2027-06-15'],[t('Noches','Nights'),'3'],[t('Habitaciones','Rooms'),'12','17'],[t('Desayuno','Breakfast'),t('Incluido','Included')]]],
 ['logistica',t('Logística','Logistics'),t('Guía de envío','Shipping manifest'),'GE-021',[
 [t('Origen','Origin'),'Santo Domingo'],[t('Destino','Destination'),'Santiago'],[t('Bultos','Packages'),'28'],[t('Peso (kg)','Weight (kg)'),'145','154']]],
 ['restaurante',t('Restaurante','Restaurant'),t('Factura de proveedor','Supplier invoice'),'FC-309',[
 [t('Producto','Item'),t('Café en grano','Coffee beans')],[t('Bolsas','Bags'),'18','13'],[t('Precio por bolsa','Unit price'),'US$12.00'],['Total','US$216.00']]],
 ['construccion',t('Construcción','Construction'),t('Recepción de materiales','Materials receipt'),'RM-502',[
 [t('Obra','Site'),'Mar 02'],[t('Material','Material'),t('Cemento','Cement')],[t('Sacos','Bags'),'120','102'],[t('Lote','Batch'),'L-76']]]
]:[
 ['eventos',t('Eventos','Events'),t('Catering para una fiesta','Party catering'),t('Invitados','Guests'),50,t('Menú','Menu'),[[t('Clásico','Classic'),18],[t('Especial','Special'),26]],t('Montaje','Setup'),65],
 ['transporte',t('Transporte','Transport'),t('Traslado privado','Private transfer'),t('Distancia (km)','Distance (km)'),35,t('Vehículo','Vehicle'),[[t('Sedán','Sedan'),1.5],[t('Minibús','Minibus'),2.4]],t('Salida','Base fare'),12],
 ['servicios',t('Limpieza','Cleaning'),t('Limpieza de oficinas','Office cleaning'),t('Superficie (m²)','Area (m²)'),90,t('Servicio','Service'),[[t('Regular','Standard'),0.65],[t('Profunda','Deep clean'),1.25]],t('Desplazamiento','Travel fee'),18],
 ['alquiler',t('Alquiler','Rentals'),t('Alquiler de equipos','Equipment rental'),t('Días','Days'),3,t('Equipo','Equipment'),[[t('Proyector','Projector'),35],[t('Sistema de audio','Sound system'),60]],t('Entrega y recogida','Delivery and pickup'),25],
 ['imprenta',t('Imprenta','Print shop'),t('Letrero a medida','Custom sign'),t('Cantidad','Quantity'),3,'Material',[[t('Vinilo','Vinyl'),28],[t('Acrílico','Acrylic'),55]],t('Preparación','Setup'),15]
]
const demoTitle=docs?t('¿Detectas la diferencia?','Can you spot the difference?'):t('Cambia un dato. Mira el precio.','Change a detail. See the price.')
const demoText=docs?t('Elige un negocio y compara el original con la lectura simulada. Corrige el dato marcado para exportar el archivo.','Choose a business and compare the original with a simulated reading. Correct the highlighted value to export the file.'):t('Elige un negocio y prueba sus tarifas de ejemplo. En tu calculadora usamos las reglas que tú definas.','Choose a business and try its sample rates. Your own calculator uses the rules you set.')
// The pricing controls and output remain native, selectable text.
function receipt(){
 return `<div class="printer">
  <div class="slip"><span aria-hidden="true">TOTAL</span><output class="total"></output></div>
  <svg class="grip" viewBox="0 0 150 116" aria-hidden="true">
    <defs><filter id="wax" x="-15%" y="-20%" width="130%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".34" numOctaves="3" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="3"/></filter></defs>
    <g filter="url(#wax)" fill="none" stroke-linecap="round" stroke-linejoin="round">
     <path stroke="#c59bff" stroke-width="7" d="M160 17C116 8 157 110 72 75"/>
     <path fill="white" stroke="#6624b9" stroke-width="6" d="M71 85Q45 94 33 72C21 70 12 61 15 52Q18 44 36 51Q18 39 26 31Q32 25 48 39Q39 19 51 18Q61 16 68 43Q90 70 71 85Z"/>
     <path stroke="#6624b9" stroke-width="5" d="M36 51l11 6M48 39l7 9"/>
     <path stroke="#71ffec" stroke-width="4" d="M85 29l9 -10M93 40l18 -4M77 20l2 -11"/>
    </g>
  </svg>
 </div>`
}
function priceTags(){
 return `<span class="price-art" aria-hidden="true"><svg viewBox="0 0 214 148">
 <defs>
 <linearGradient id="plum" x2=".7" y2="1"><stop stop-color="#df96ff"/><stop offset=".4" stop-color="#a435ff"/><stop offset="1" stop-color="#6522cf"/></linearGradient>
 <linearGradient id="aqua" x2=".7" y2="1"><stop stop-color="#94fff2"/><stop offset="1" stop-color="#00ccc5"/></linearGradient>
 </defs>
 <g fill="none" stroke="#5a18ab" stroke-width="6" stroke-linecap="round" filter="url(#wax)">
 <path d="M202 77C159 126 166 19 117 32"/>
 <path fill="white" d="M123 41Q113 59 92 48L73 38C64 32 68 22 83 24C76 12 86 9 99 19C97 6 111 6 120 21Q127 27 123 41Z"/>
 <path d="M83 24l9 5M99 19l5 6"/>
 <path stroke="#00c7ba" stroke-width="4" d="M23 53l-12 -7M33 43l-9 -16M45 35l1 -12"/>
 </g>
 <g class="swing">
 <path fill="#009092" d="M92 61L129 58L165 104Q170 111 163 117L135 137Q128 143 122 136L86 91Z"/>
 <path fill="url(#aqua)" d="M92 56L129 53L165 99Q170 106 163 112L135 132Q128 138 122 131L86 86Z"/>
 <g transform="rotate(-32 92 62)"><rect x="88" y="89" width="31" height="5" rx="2" fill="white"/><rect x="88" y="100" width="22" height="5" rx="2" fill="white"/></g>
 <g transform="rotate(23 89 57)">
 <path fill="#451394" d="M79 54H100L132 83V130Q132 140 122 140H57Q47 140 47 130V83Z"/>
 <path fill="url(#plum)" stroke="#bc75ff" stroke-width="2" d="M79 49H100L132 78V125Q132 135 122 135H57Q47 135 47 125V78Z"/>
 <circle cx="89" cy="65" r="6" fill="#351471" stroke="white" stroke-width="3"/>
 <text x="89" y="115" fill="white" font-size="32" font-weight="800" text-anchor="middle"></text>
 </g>
 <path d="M84 65C66 58 72 39 85 35Q102 31 104 55" fill="none" stroke="#170e44" stroke-width="4" stroke-linecap="round"/>
 </g>
 </svg></span>`
}
function replay(el){
 if(!el)return
 el.classList.remove('react')
 void el.offsetWidth
 el.classList.add('react')
}

const demo=`<div class="sectors" role="group" aria-labelledby="demoHeading">${sectors.map(x=>`<button data-sector="${x[0]}">${x[1]}</button>`).join('')}</div><div class="work" id="example"></div><p class="caption">${docs?t('Ejemplos ficticios precargados. No se suben documentos ni se consulta una IA.','Preloaded fictional examples. No uploads or live AI.'):t('Importes de ejemplo en dólares, antes de impuestos.','Illustrative US dollar amounts before taxes.')}</p><a class="custom" href="#contacto">${t('¿Tu negocio es diferente? Cuéntanos cómo trabajas','Different business? Tell us how you work')} ↗</a>`
document.body.insertAdjacentHTML('afterbegin',`
<header class="wrap"><a class="brand" href="/${lang}">${product} <small>${t('por','by')} Arcova</small></a><nav><a class="extra" href="#demo">Demo</a><a class="extra" href="#planes">${plans}</a><span class="languages" role="group" aria-label="Idioma / Language">${['es','en'].map(code=>code===document.documentElement.lang.slice(0,2)?`<button type="button" class="current-lang" aria-pressed="true" lang="${code}">${code.toUpperCase()}</button>`:`<a class="language" lang="${code}" hreflang="${code}" aria-label="${t('Switch to English','Cambiar a español')}" href="?lang=${code}">${code.toUpperCase()}</a>`).join('<span aria-hidden="true">/</span>')}</span><a class="request" href="#contacto">${action} ↗</a></nav></header>
<main><section class="hero wrap"><div><h1><span>${heading[0]}</span><span>${heading[1]}</span><em>${heading[2]}<svg viewBox="0 0 520 24" preserveAspectRatio="none" aria-hidden="true"><path d="M6 18 Q186 -4 511 9"/><path d="M88 21 Q288 7 462 17" opacity=".6" stroke-width="3"/></svg></em></h1><p>${lead}</p><div class="actions"><a class="pill" href="#demo">${trial} ↓</a><a href="#planes">${t('Ver planes','See plans')} ↗</a></div></div><figure><img fetchpriority="high" src="${docs?'familia':'mascota'}.png" alt="${docs?t('Archivador de Arcova con visor turquesa','Arcova filing cabinet with teal visor'):t('Calculadora de Arcova imprimiendo un recibo','Arcova calculator printing a receipt')}"></figure></section>
<section id="demo" class="demo"><div class="wrap"><h2 id="demoHeading">${demoTitle}</h2><p class="intro">${demoText}</p>${demo}</div></section>
<section class="wrap" id="planes"><div class="row"><h2>${t('Planes de implementación','Implementation plans')}</h2><div class="switch"><button>RD$</button><button>US$</button></div></div><div class="plans"></div><p class="caption">${t('Precios orientativos antes de impuestos. El soporte mensual es opcional. Hosting, licencias y consumo de servicios externos se cotizan aparte.','Indicative prices before tax. Monthly support is optional. Hosting, licenses and third-party usage are quoted separately.')}</p><div class="faq">${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section id="contacto" class="contact"><div class="wrap work"><div><h2>${docs?t('¿Qué documento revisas a diario?','What do you review every day?'):t('¿Qué quieres cotizar?','What would you like to quote?')}</h2><p>${t('Cuéntanos cómo lo haces hoy y coordinamos una demostración. Usa ejemplos sin datos privados.','Tell us about your workflow to arrange a demo. Please leave out private data.')}</p><a href="mailto:projects@arcovaco.com?subject=Arcova%20${product}">projects@arcovaco.com ↗</a><a href="https://wa.me/18096070638?text=${encodeURIComponent(t('Hola, Arcova. Me interesa una demo de ','Hi Arcova, I’d like a demo of ')+product)}">WhatsApp ↗</a></div>
<form class="box" method="post" action="/"><input type="hidden" name="form-name" value="arcova-proyecto"><input name="bot-field" hidden tabindex="-1" autocomplete="off"><div class="fields"><label>${t('Nombre','Name')}<input required name="nombre" maxlength="90" pattern=".*\\S.*" autocomplete="name"></label><label>Email<input required name="email" type="email" maxlength="254" autocomplete="email"></label><label class="full">${t('Empresa (opcional)','Company (optional)')}<input name="empresa" maxlength="120" autocomplete="organization"></label><label class="full">${t('Plan de interés','Plan')}<select id="plan"><option>${t('Por definir','Not sure yet')}</option>${prices.map(p=>'<option>'+p[0]+'</option>').join('')}</select></label><label class="full">${t('Mensaje','Message')}<textarea name="mensaje" rows="3" maxlength="1500" required pattern=".*\\S.*"></textarea></label></div><p class="caption">${local?t('Vista local. Este formulario no envía mensajes.','Local preview. This form sends no messages.'):t('Arcova usará tus datos para coordinar la demo.','Arcova will use your details to arrange the demo.')}</p><button class="pill" type="submit">${local?t('Probar formulario','Test form'):action} ↗</button><p id="request-status" role="status"></p></form></div></section></main>
<footer class="wrap row"><a href="/${lang}">Arcova ↗</a><a href="/alo-bot/${lang}">Aló Bot ↗</a><a href="/${other.toLowerCase()}/${lang}">${other} ↗</a><a href="#top">↑ ${t('Volver arriba','Back to top')}</a></footer>`)
if(docs){
 document.body.insertAdjacentHTML('afterbegin',archivo.defs)
 $('.contact h2').insertAdjacentHTML('afterend',archivo.mail)
}
const example=$('#example')
const resetButton=`<button id="reset">${t('Reiniciar','Reset')}</button>`
function quotation([key,sector,title,label,num,option,values,fee,base]){
 const sign=key==='imprenta',money=n=>'US$'+(Math.round(n*100+1e-7)/100).toFixed(2)
 example.innerHTML=`<div class="box"><h3>${title}</h3><div class="fields">${sign?field(t('Ancho (cm)','Width (cm)'),'width',120)+field(t('Alto (cm)','Height (cm)'),'height',60):''}<label>${option}<select id="material">${values.map(([name,rate])=>`<option value="${rate}">${name}</option>`).join('')}</select></label>${field(label,'qty',num)}</div><p class="caption" id="rules"></p></div>
 <div class="box dark"><h3>${t('Tu estimado','Your estimate')}</h3><div id="breakdown"></div>${receipt()}<div class="actions"><button id="copy" class="pill">${t('Copiar estimado','Copy estimate')}</button>${resetButton}</div><p role="status" id="feedback"></p></div>`
 const inputs=[...example.querySelectorAll('input,select')]
 function recalc(){
  replay($('.printer'))
  const rate=+$('#material').value,qty=+$('#qty').value
  $('#feedback').textContent=''
  $('#rules').textContent=(sign?t('Área por unidad × cantidad','Area per unit × quantity'):label)+' × '+money(rate)+' + '+money(base)+' '+t('de cargo fijo.','fixed charge.')
  const ok=inputs.every(x=>x.validity.valid)
  $('#copy').disabled=!ok
  if(!ok){$('#breakdown').textContent=t('Usa enteros del 1 al 1000.','Use whole numbers from 1 to 1000.');$('output').textContent='—';return}
  const units=sign?+$('#width').value*+$('#height').value*qty/10000:qty
  $('#breakdown').innerHTML=line(sign?t('Área total (m²)','Total area (m²)'):label,units)+line($('#material').selectedOptions[0].text,money(units*rate))+line(fee,money(base))
  $('output').textContent=money(units*rate+base)
 }
 inputs.forEach(i=>i.oninput=recalc)
 $('#copy').onclick=async()=>{
  const feedback=$('#feedback'),text=t('Ejemplo','Example')+' · '+title+'\n'+(sign?$('#width').value+' × '+$('#height').value+' cm × '+$('#qty').value+'\n':'')+$('#breakdown').innerText+'\nTotal '+$('output').textContent
  try{await navigator.clipboard.writeText(text);replay($('.printer'));feedback.textContent=t('Estimado copiado.','Estimate copied.')}catch{feedback.textContent=text}
 }
 recalc()
}
function reading([key,sector,title,id,fields]){
 const pos=fields.findIndex(f=>f.length===3),[label,right,wrong]=fields[pos]
 example.innerHTML=`<article class="box"><h3>${title}</h3><div class="ticket"><small>${sector} · ${id}</small>${fields.map(f=>line(...f)).join('')}</div></article>
 <div class="box dark"><h3>${t('Lectura simulada','Simulated reading')}${archivo.review}</h3>${fields.map(([name,value],i)=>i===pos?`<label class="line">${name}<input type="number" id="qty" required min="1" value="${wrong}"></label>`:line(name,value)).join('')}<p id="feedback" role="status"></p><div class="actions"><button class="pill" id="confirm" disabled>${t('Confirmar datos','Confirm data')}</button><button class="pill" id="csv" hidden>${t('Descargar CSV','Download CSV')} ↓</button>${resetButton}</div></div>`
 const input=$('#qty'),feedback=$('#feedback')
 function check(){
  const valid=input.valueAsNumber===Number(right)
  $('.review').classList.remove('confirmed')
  $('.review').classList.toggle('matched',valid)
  $('#confirm').disabled=!valid;$('#confirm').hidden=false;$('#csv').hidden=true
  input.setAttribute('aria-invalid',!valid)
  feedback.classList.toggle('good',valid)
  feedback.textContent=valid?t('Los datos coinciden.','The values match.'):t('Revisa el valor de ','Check the value for ')+label.toLowerCase()+'.'
 }
 input.oninput=check;check()
 $('#confirm').onclick=()=>{$('.review').classList.add('confirmed');$('#confirm').hidden=true;$('#csv').hidden=false;feedback.textContent=t('Listo para exportar.','Ready to export.');$('#csv').focus()}
 $('#csv').onclick=()=>{
  if(input.valueAsNumber!==Number(right))return
  const csv=[['ID',...fields.map(f=>f[0])],[id,...fields.map(f=>f[1])]].map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='Arcova-'+id+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
}
function changeSector(s,update){
 document.querySelectorAll('[data-sector]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sector===s[0]))
 if(docs)reading(s);else quotation(s)
 $('#reset').onclick=()=>{changeSector(s,false);example.querySelector('input,select').focus()}
 if(update){
 const u=new URL(location.href);u.searchParams.set('sector',s[0]);u.hash='demo';history.replaceState(null,'',u)
 }
}
document.querySelectorAll('[data-sector]').forEach((b,i)=>b.onclick=()=>{changeSector(sectors[i],true);syncLang()})
changeSector(sectors.find(s=>s[0]===new URLSearchParams(location.search).get('sector'))||sectors[0],false)
if(!docs)$('#planes h2').insertAdjacentHTML('beforeend',priceTags())
const switches=[...document.querySelectorAll('.switch button')]
let market
function render(m){
 if(!docs){
  $('.price-art text').textContent=m?'US$':'RD$'
  replay($('.price-art'))
 }
 market=m
 switches.forEach((b,j)=>b.setAttribute('aria-pressed',j===m))
 const money=n=>(m?'US$':'RD$')+n.toLocaleString('en-US')
 $('.plans').innerHTML=prices.map((p,j)=>`<article><h3>${p[0]}${docs?archivo.folder(j):""}</h3><div class="price">${j===2?t('Desde ','From '):''}${money(p[m+1])}</div><small>${p[m+3]?t('Soporte desde ','Support from ')+money(p[m+3])+t('/mes','/mo'):t('Sin mensualidad','No monthly fee')}</small><ul>${p[5].map(x=>'<li>'+x+'</li>').join('')}</ul><a class="pill" href="#contacto">${t('Consultar','Ask about')} ${p[0]} ↗</a></article>`).join('')
 document.querySelectorAll('.plans a').forEach((a,j)=>a.onclick=()=>$('#plan').selectedIndex=j+1)
}
switches.forEach((b,i)=>b.onclick=()=>render(i));render(en?1:0)
const form=$('form'),statusText=$('#request-status')
form.onsubmit=async e=>{
 e.preventDefault()
 const data=new FormData(form),btn=form.querySelector('button')
 if(!data.get('mensaje').trim()){statusText.textContent=t('Escribe un mensaje.','Enter a message.');return}
 data.set('mensaje',product+' · '+$('#plan').value+' · '+(market?'US$':'RD$')+'\n'+data.get('mensaje'))
 data.set('subject','Arcova · '+product)
 if(local){statusText.textContent=t('Formulario válido. No se envió ninguna solicitud.','Valid form. No request was sent.');return}
 btn.disabled=true
 try{
 const response=await fetch('/',{method:'POST',body:new URLSearchParams(data),signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error()
 if(!data.get('bot-field')) window.dispatchEvent(new Event('arcova:lead'))
 statusText.textContent=t('¡Gracias! Te responderemos por correo.','Thanks! We’ll reply by email.');form.reset()
 }catch{statusText.textContent=t('No pudimos confirmar el envío. Escríbenos por correo.','Delivery unconfirmed. Please email us.')}
 finally{btn.disabled=false}
}
function syncLang(){
 const u=new URL(location.href)
 u.searchParams.set('lang',t('en','es'))
 $('.language').href=u.search+u.hash
}
$('.current-lang').onclick=()=>window.arcovaLocale.choose(t('es','en'))
$('.language').addEventListener('click',event=>{
 if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey) window.arcovaLocale.choose(t('en','es'),false)
})
syncLang();window.addEventListener('hashchange',syncLang)
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})

if(!docs){
 const entrance=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting)replay(entry.target)
 },{threshold:.5})
 const watchReceipt=()=>{
  entrance.disconnect()
  entrance.observe($('.printer'))
  entrance.observe($('.price-art'))
 }
 watchReceipt()
 new MutationObserver(watchReceipt).observe(example,{childList:true})
 $('.price-art').addEventListener('animationend',()=>$('.price-art').classList.remove('react'))
}

if(docs){
 const letter=$('.mail')
 form.addEventListener('input',()=>letter.classList.toggle('packed',form.matches(':valid')&&!!form.elements.mensaje.value.trim()))
 const inView=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('peek',entry.isIntersecting)
 },{threshold:.6})
 const watch=()=>{
  inView.disconnect()
  document.querySelectorAll('.folder,.mail,.review').forEach(el=>inView.observe(el))
 }
 watch()
 const updated=new MutationObserver(watch)
 updated.observe($('.plans'),{childList:true})
 updated.observe(example,{childList:true})
}
