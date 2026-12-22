'use strict'
const $=s=>document.querySelector(s), docs=document.body.classList.contains('docs')
const en=new URLSearchParams(location.search).get('lang')==='en', t=(a,b)=>en?b:a
document.documentElement.lang=t('es-DO','en')
const product=docs?'Documentos':'Cotiza', other=docs?'Cotiza':'Documentos'
const lang='?lang='+t('es','en')
const local=!['arcovaco.com','www.arcovaco.com'].includes(location.hostname)
const heading=docs?t(['Del papel','a datos','revisados.'],['From paper','to verified','data.']):t(['Tus precios,','tus reglas,','al instante.'],['Your prices,','your rules,','in seconds.'])
const lead=docs?t('Convierte órdenes de compra en datos que tu equipo puede revisar y exportar.','Turn purchase orders into data your team can review and export.'):t('Tus clientes eligen medidas, material y cantidad. Tu negocio define cómo se calcula el precio.','Customers choose dimensions, material and quantity. You set the pricing rules.')
const trial=docs?t('Revisar una orden','Review an order'):t('Probar calculadora','Try calculator')
const action=t('Pedir demo','Book demo'),plans=t('Planes','Plans')
const questions=docs?[
[t('¿Puedo subir mis documentos?','Can I upload my documents?'),t('Esta muestra usa una orden ficticia. Para el piloto acordamos un formato y trabajamos con ejemplos sin datos personales.','This demo uses a fictional order. For the pilot we agree on a format and use examples without personal data.')],
[t('¿Quién confirma la lectura?','Who verifies the data?'),t('Tu equipo revisa los campos y corrige diferencias antes de exportar. En el piloto medimos los aciertos por campo con 20 ejemplos.','Your team reviews and corrects fields before export. The pilot measures accuracy per field on 20 examples.')],
[t('¿Se conecta a mi sistema?','Can it connect to my system?'),t('Primero verificamos la API y los permisos. El plan Integrado contempla una conexión.','We check the API and permissions first. The Integrated plan covers one connection.')]]:[
[t('¿Puedo usar mi hoja de cálculo?','Can I use my spreadsheet?'),t('Sí. Revisamos contigo fórmulas, unidades y redondeos. Antes de activar la calculadora comparamos diez resultados con tu hoja aprobada.','Yes. We review formulas, units and rounding with you and test ten results against your approved spreadsheet before launch.')],
[t('¿Y si el precio depende de una visita?','What if I need a site visit?'),t('Cotiza también puede recopilar los datos y dejar el precio en manos de tu equipo. La recepción de solicitudes sin cálculo empieza en RD$18,000 o US$550.','Cotiza can collect project details and leave pricing to your team. Request intake without a calculator starts at RD$18,000 or US$550.')],
[t('¿Funciona con Aló Bot?','Can I use it with Aló Bot?'),t('Podemos evaluar una conexión con Daniela para recoger solicitudes por llamada o WhatsApp. La integración se cotiza por separado.','We can scope a connection with Daniela for phone or WhatsApp requests. This integration is quoted separately.')]]
const prices=docs?[
[t('Piloto','Pilot'),55000,1600,0,0,t(['1 formato y hasta 8 campos','20 órdenes de ejemplo','Informe de errores por campo'],['1 format and up to 8 fields','20 sample orders','Field accuracy report'])],
[t('Equipo','Team'),125000,3800,6500,199,t(['Hasta 3 formatos y 2 roles','Bandeja de revisión','Exportación a CSV'],['Up to 3 formats and 2 roles','Review queue','CSV export'])],
[t('Integrado','Integrated'),250000,7500,13500,450,t(['Hasta 5 formatos y una API','Detección de duplicados','Historial de aprobaciones'],['Up to 5 formats and one API','Duplicate detection','Approval history'])]]:[
[t('Básico','Basic'),25000,750,1500,49,t(['Una familia de productos','Hasta 5 datos de entrada','Estimado en pantalla'],['One product family','Up to 5 inputs','On-screen estimate'])],
[t('Profesional','Professional'),60000,1800,3500,119,t(['Hasta 3 familias y 10 reglas','Tarifario editable','PDF con tu marca y formulario'],['Up to 3 families and 10 rules','Editable rates','Branded PDF and inquiry form'])],
[t('Integrado','Integrated'),150000,4500,8500,280,t(['Una conexión con tu CRM o ERP','Dos perfiles de usuario','Historial y control de descuentos'],['One CRM or ERP connection','Two user roles','History and discount review'])]]
const field=(label,id,val,extra='')=>`<label>${label}<input type="number" id="${id}" required value="${val}" min="1" max="1000" step="1" ${extra}></label>`
const line=(a,b)=>`<div class="line"><span>${a}</span><b>${b}</b></div>`
const demo=docs?`<article class="box"><h3>${t('Orden original','Original order')}</h3><div class="ticket"><small>OC-208 • ${t('Papelería Mar','Mar Stationery')}</small>${line(t('Producto','Item'),t('Cajas de papel','Paper boxes'))}${line(t('Cantidad','Quantity'),18)}${line(t('Precio unitario','Unit price'),'US$12.00')}${line('Total','US$216.00')}</div><p class="caption">${t('Compara la cantidad con la lectura simulada.','Check the quantity against the extracted data.')}</p></article>
<div class="box dark"><h3>${t('Lectura simulada','Simulated reading')}</h3><div class="fields">${field(t('Cantidad','Quantity'),'qty',13)}${field(t('Precio unitario (US$)','Unit price (US$)'),'unit',12)}</div><p class="caption">${t('Total calculado','Calculated total')}</p><output class="total"></output><p id="feedback" role="status"></p><div class="actions"><button class="pill" id="confirm" disabled>${t('Confirmar datos','Confirm data')}</button><button class="pill" id="csv" hidden>${t('Descargar CSV','Download CSV')} ↓</button><button id="reset">${t('Reiniciar','Reset')}</button></div></div>`:
`<div class="box"><h3>${t('Letrero a medida','Custom sign')}</h3><div class="fields">${field(t('Ancho (cm)','Width (cm)'),'width',120)}${field(t('Alto (cm)','Height (cm)'),'height',60)}<label>Material<select id="material"><option value="28">${t('Vinilo','Vinyl')}</option><option value="55">${t('Acrílico','Acrylic')}</option></select></label>${field(t('Cantidad','Quantity'),'qty',3)}</div><p class="caption">${t('Prueba cambiar de vinilo a acrílico o duplicar la cantidad.','Try switching to acrylic or doubling the quantity.')}</p></div>
<div class="box dark"><h3>${t('Tu estimado','Your estimate')}</h3><div id="breakdown"></div><output class="total"></output><p class="caption">${t('Precios ficticios en dólares. No incluyen instalación, transporte ni impuestos.','Sample US dollar rates exclude installation, delivery and taxes.')}</p><div class="actions"><button id="copy" class="pill">${t('Copiar estimado','Copy estimate')}</button><button id="reset">${t('Reiniciar','Reset')}</button></div><p id="feedback" role="status"></p></div>`
document.body.insertAdjacentHTML('afterbegin',`
<header class="wrap"><a class="brand" href="/${lang}">${product} <small>${t('por','by')} Arcova</small></a><nav><a class="extra" href="#demo">Demo</a><a class="extra" href="#planes">${plans}</a><a class="language" href="?lang=${t('en','es')}">${t('EN','ES')}</a><a class="request" href="#contacto">${action} ↗</a></nav></header>
<main><section class="hero wrap"><div><h1><span>${heading[0]}</span><span>${heading[1]}</span><em>${heading[2]}<svg viewBox="0 0 520 24" preserveAspectRatio="none" aria-hidden="true"><path d="M6 18 Q186 -4 511 9"/><path d="M88 21 Q288 7 462 17" opacity=".6" stroke-width="3"/></svg></em></h1><p>${lead}</p><div class="actions"><a class="pill" href="#demo">${trial} ↓</a><a href="#planes">${t('Ver planes','See plans')} ↗</a></div></div><figure><img fetchpriority="high" src="${docs?'familia':'mascota'}.png" alt="${docs?t('Archivador de Arcova con visor turquesa','Arcova filing cabinet with teal visor'):t('Calculadora de Arcova imprimiendo un recibo','Arcova calculator printing a receipt')}"></figure></section>
<section id="demo" class="demo"><div class="wrap"><h2>${docs?t('¿13 cajas o 18?','13 boxes or 18?'):t('Cambia un dato. Mira el precio.','Change a detail. See the price.')}</h2><p class="intro">${docs?t('Corrige la cantidad y confirma el total para descargar el archivo. Este ejemplo está precargado y no envía datos a una IA.','Correct the quantity and confirm the total to download the file. This preloaded example sends no data to AI.'):t('En este ejemplo, el precio depende del área y el material. La preparación se cobra una vez por pedido.','Here the price depends on area and material. Setup applies once per order.')}</p><div class="work">${demo}</div></div></section>
<section class="wrap" id="planes"><div class="row"><h2>${t('Planes de implementación','Implementation plans')}</h2><div class="switch"><button>RD$</button><button>US$</button></div></div><div class="plans"></div><p class="caption">${t('Precios orientativos antes de impuestos. El soporte mensual es opcional. Hosting, licencias y consumo de servicios externos se cotizan aparte.','Indicative prices before tax. Monthly support is optional. Hosting, licenses and third-party usage are quoted separately.')}</p><div class="faq">${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section id="contacto" class="contact"><div class="wrap work"><div><h2>${docs?t('¿Qué documento revisas a diario?','What do you review every day?'):t('¿Qué quieres cotizar?','What would you like to quote?')}</h2><p>${t('Cuéntanos cómo lo haces hoy y coordinamos una demostración. Usa ejemplos sin datos privados.','Tell us about your workflow to arrange a demo. Please leave out private data.')}</p><a href="mailto:projects@arcovaco.com?subject=Arcova%20${product}">projects@arcovaco.com ↗</a><a href="https://wa.me/18096070638?text=${encodeURIComponent(t('Hola, Arcova. Me interesa una demo de ','Hi Arcova, I’d like a demo of ')+product)}">WhatsApp ↗</a></div>
<form class="box" method="post" action="/"><input type="hidden" name="form-name" value="arcova-proyecto"><input name="bot-field" hidden tabindex="-1" autocomplete="off"><div class="fields"><label>${t('Nombre','Name')}<input required name="nombre" maxlength="90" pattern=".*\\S.*" autocomplete="name"></label><label>Email<input required name="email" type="email" maxlength="254" autocomplete="email"></label><label class="full">${t('Empresa (opcional)','Company (optional)')}<input name="empresa" maxlength="120" autocomplete="organization"></label><label class="full">${t('Plan de interés','Plan')}<select id="plan"><option>${t('Por definir','Not sure yet')}</option>${prices.map(p=>'<option>'+p[0]+'</option>').join('')}</select></label><label class="full">${t('Mensaje','Message')}<textarea name="mensaje" rows="3" maxlength="1500" required pattern=".*\\S.*"></textarea></label></div><p class="caption">${local?t('Vista local. Este formulario no envía mensajes.','Local preview. This form sends no messages.'):t('Arcova usará tus datos para coordinar la demo.','Arcova will use your details to arrange the demo.')}</p><button class="pill" type="submit">${local?t('Probar formulario','Test form'):action} ↗</button><p id="request-status" role="status"></p></form></div></section></main>
<footer class="wrap row"><a href="/${lang}">Arcova ↗</a><a href="/alo-bot/${lang}">Aló Bot ↗</a><a href="/${other.toLowerCase()}/${lang}">${other} ↗</a><a href="#top">↑ ${t('Volver arriba','Back to top')}</a></footer>`)
const out=$('output'),feedback=$('#feedback'),inputs=[...document.querySelectorAll('.demo input,.demo select')]
function recalc(){
 const ok=inputs.every(i=>i.validity.valid),q=+$('#qty').value
 feedback.textContent=''
 if(docs){
 const unit=+$('#unit').value,valid=q===18&&unit===12
 out.textContent=ok?'US$'+(q*unit).toFixed(2):'—'
 $('#confirm').disabled=!valid;$('#confirm').hidden=false;$('#csv').hidden=true
 $('#qty').setAttribute('aria-invalid',q!==18);$('#unit').setAttribute('aria-invalid',unit!==12)
 feedback.classList.toggle('good',valid)
 feedback.textContent=valid?t('Los datos coinciden.','The values match.'):t('Revisa los campos marcados.','Review the highlighted fields.')
 }else{
 $('#copy').disabled=!ok
 if(!ok){out.textContent='—';$('#breakdown').textContent=t('Usa números enteros del 1 al 1000.','Use whole numbers from 1 to 1000.');return}
 const area=+$('#width').value*+$('#height').value*q/10000,rate=+$('#material').value
 const cents=Math.round(area*rate*100+1e-7)
 $('#breakdown').innerHTML=line(t('Área total','Total area'),area+' m²')+line('Material · US$'+rate+'/m²','US$'+(cents/100).toFixed(2))+line(t('Preparación','Setup'),'US$15.00')
 out.textContent='US$'+((cents+1500)/100).toFixed(2)
 }
}
inputs.forEach(i=>i.oninput=recalc)
$('#reset').onclick=()=>{inputs.forEach(i=>{if(i.tagName==='SELECT')i.selectedIndex=0;else i.value=i.defaultValue});recalc();inputs[0].focus()}
if(docs){
 $('#confirm').onclick=()=>{$('#confirm').hidden=true;$('#csv').hidden=false;feedback.textContent=t('Orden revisada. Ya puedes descargarla.','Order reviewed. Ready to download.');$('#csv').focus()}
 $('#csv').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+t('Orden,Producto,Cantidad,Precio USD,Total USD\r\nOC-208,Cajas de papel,','Order,Item,Quantity,Price USD,Total USD\r\nOC-208,Paper boxes,')+'18,12.00,216.00\r\n'],{type:'text/csv'}));a.download='Arcova-OC-208.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
}else $('#copy').onclick=async()=>{
 const text=t('Ejemplo de Cotiza','Cotiza example')+' · '+$('#material').selectedOptions[0].text+' · '+$('#width').value+' × '+$('#height').value+' cm × '+$('#qty').value+'\n'+$('#breakdown').innerText+'\nTotal '+out.textContent
 try{await navigator.clipboard.writeText(text);feedback.textContent=t('Estimado copiado.','Estimate copied.')}catch{feedback.textContent=text}
}
recalc()
const switches=[...document.querySelectorAll('.switch button')]
let market
function render(m){
 market=m
 switches.forEach((b,j)=>b.setAttribute('aria-pressed',j===m))
 const money=n=>(m?'US$':'RD$')+n.toLocaleString('en-US')
 $('.plans').innerHTML=prices.map((p,j)=>`<article><h3>${p[0]}</h3><div class="price">${j===2?t('Desde ','From '):''}${money(p[m+1])}</div><small>${p[m+3]?t('Soporte desde ','Support from ')+money(p[m+3])+t('/mes','/mo'):t('Sin mensualidad','No monthly fee')}</small><ul>${p[5].map(x=>'<li>'+x+'</li>').join('')}</ul><a class="pill" href="#contacto">${t('Consultar','Ask about')} ${p[0]} ↗</a></article>`).join('')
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
 statusText.textContent=t('¡Gracias! Te responderemos por correo.','Thanks! We’ll reply by email.');form.reset()
 }catch{statusText.textContent=t('No pudimos confirmar el envío. Escríbenos por correo.','Delivery unconfirmed. Please email us.')}
 finally{btn.disabled=false}
}
function syncLang(){$('.language').href='?lang='+t('en','es')+location.hash}
syncLang();window.addEventListener('hashchange',syncLang)
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
