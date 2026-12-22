(() => {
 const contact=document.querySelector('#contacto, #contact')
 const host=document.createElement('section')
 host.id='productos'
 host.style.cssText='display:block;position:relative;padding:0;margin:0;width:100%;scroll-margin-top:70px'
 const root=host.attachShadow({mode:'open'})
 contact.before(host)
 const products=[
  ['alo-bot','Aló Bot','/alo-bot/media/idle.webp','Atiende llamadas y mensajes de WhatsApp.','Answer calls and WhatsApp messages.'],
  ['cotiza','Cotiza','/cotiza/mascota.png','Calcula un estimado con las tarifas de tu negocio.','Turn your rates into an instant estimate.'],
  ['documentos','Documentos','/documentos/familia.png','Extrae datos de tus archivos y revísalos antes de exportar.','Extract, review and export data from your files.']
 ]
 const current=location.pathname.split('/')[1]
 const css=document.createElement('style')
 css.textContent=`
 *{box-sizing:border-box}
 .family{font:500 16px/1.55 Pop,Poppins,Arial,sans-serif;color:#100f46;background:radial-gradient(ellipse at 4% 90%,#d2fff990,transparent 42%),radial-gradient(ellipse at 96% 0%,#ddd0ff90,transparent 47%),#f8f7ff;padding:clamp(52px,6vw,88px) 5%;text-align:center}
 .inside{max-width:1120px;margin:auto}
 h2,h3,p{margin:0}
 h2,h3,strong{font-family:Pop,Poppins,Arial,sans-serif;font-weight:800;letter-spacing:-.055em;line-height:1.06}
 h2{font-size:clamp(34px,4.4vw,68px);text-wrap:balance}
 em{color:#6425df;font-style:normal}
 .lead{color:#4c4a70;max-width:58ch;margin:18px auto 0;font-size:clamp(16px,1.3vw,19px);text-wrap:balance}
 nav{display:grid;grid-template-columns:repeat(3,1fr);gap:4%;margin:38px auto 42px}
 a{color:inherit;text-decoration:none;display:block;position:relative;border-radius:20px}
 a:focus-visible{outline:3px solid #12a8bb;outline-offset:6px}
 .art{height:clamp(160px,16vw,218px);display:flex;justify-content:center;mix-blend-mode:multiply}
 img{display:block;width:100%;object-fit:contain}
 .documentos img{object-fit:cover;object-position:right;width:auto;aspect-ratio:.85;height:100%}
 h3{font-size:clamp(26px,2.4vw,38px);margin:16px 0 8px}
 nav p{max-width:28ch;margin:auto;color:#444261;text-wrap:balance}
 b{display:inline-block;margin-top:12px;color:#5c22cf;font-weight:700}
 .trail{position:absolute;width:35%;left:89%;top:22%;overflow:visible;color:#8953ed}
 .cotiza .trail{transform:scaleY(-1);top:28%}
 .future{display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;margin:0 auto 32px;color:#514b74}
 .future span{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px}
 .future img{width:70px;height:80px;object-fit:cover;object-position:left;mix-blend-mode:multiply}
 .future span:last-child img{object-position:right}
 @media(max-width:690px){.future{gap:12px}.future small{width:100%}.future span{flex-direction:column;font-size:13px}}
 .bundle{border-radius:30px;padding:32px 4%;display:flex;align-items:center;text-align:left;gap:24px;justify-content:space-between;background:radial-gradient(ellipse at bottom left,#462588,transparent 76%),#131044;color:white}
 strong{display:block;font-size:clamp(25px,2.3vw,34px)}
 .bundle p{margin:9px 0 0;color:#e0dbff;max-width:56ch}
 .bundle a{background:#65f5e3;color:#0e0c43;font-weight:700;padding:14px 23px;border-radius:36px;white-space:nowrap}
 @media(prefers-reduced-motion:no-preference){
 img,.bundle a{transition:transform .32s ease}
 nav a:is(:hover,:focus-visible) img{transform:translateY(-8px) rotate(-4deg)}
 nav a:is(:hover,:focus-visible) b{text-decoration:underline}
 .bundle a:hover{transform:translateY(-3px)}
 }
 @media(max-width:820px){.bundle{display:grid;text-align:center;justify-items:center;justify-content:center}.trail{width:24%;left:94%}}
 @media(max-width:690px){
 nav{display:flex;flex-direction:column;gap:0;margin:20px auto 24px}
 nav a{display:grid;grid-template-columns:36% 1fr;align-items:center;padding:22px 0;gap:5%;text-align:left;border-radius:0}
 nav a+a{border-top:1px solid #cecaeb}
 .art{height:min(32vw,156px)}
 h3{margin:0 0 6px;font-size:clamp(21px,6vw,29px)}
 nav p,b,.bundle p{font-size:14px;line-height:1.42;margin-left:0}
 b{margin-top:7px}.trail{display:none}
 .bundle{padding:26px 16px;gap:18px;border-radius:22px}
 .bundle a{font-size:14px;padding:13px 18px}
 }`
 const content=document.createElement('div')
 content.className='family'
 root.append(css,content)
 function draw(){
  const en=document.documentElement.lang.startsWith('en')
  const tr=(es,eng)=>en?eng:es
  host.setAttribute('aria-label',tr('Productos de Arcova','Arcova products'))
  content.innerHTML=`<div class="inside"><h2>${tr('Conoce a la <em>familia Arcova.</em>','Meet the <em>Arcova family.</em>')}</h2>
  <p class="lead">${tr('Elige el producto que necesitas o conecta los tres para atender, cotizar y organizar cada solicitud.','Choose one product or connect all three to handle inquiries, prepare quotes and organize records.')}</p>
  <nav aria-label="${tr('Explorar productos','Explore products')}">${products.map(([slug,title,src,es,eng],i)=>{
   const here=current===slug
   return `<a class="${slug}" href="${here?'#demo':'/'+slug+'/?lang='+tr('es','en')}">
   <div class="art"><img loading="lazy" src="${src}" alt=""></div>
   <div><h3>${title}</h3><p>${tr(es,eng)}</p><b>${here?tr('Volver a la demo ↑','Back to demo ↑'):tr('Explorar','Explore')+' ↗'}</b></div>
   ${i<2?'<svg class="trail" viewBox="0 0 120 46" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3.5"><path d="M4 34 Q58 -9 113 32" stroke-dasharray="3 9"/><path d="M98 34l17 1 -6 -16"/></svg>':''}</a>`
  }).join('')}</nav>
  <div class="future"><small>${tr('En preparación','In development')}</small>
  <span><img alt="" loading="lazy" src="/productos/operaciones.jpg">${tr('Operaciones','Operations')}</span>
  <span><img alt="" loading="lazy" src="/productos/automatizaciones.jpg">${tr('Automatizaciones','Automations')}</span></div>
  <div class="bundle"><div><strong>${tr('Integración empresarial','Business integration')}</strong>
  <p>${tr('Cuéntanos qué herramientas usas hoy. Te proponemos cómo conectarlas con los productos de Arcova y cuánto costaría.','Tell us which tools you use. We’ll show you how to connect them to Arcova products and what it would cost.')}</p></div>
  <a href="#${contact.id}">${tr('Cotizar integración','Get an integration quote')} ↗</a></div></div>`
  content.querySelector('.bundle a').onclick=()=>{
   const form=contact.querySelector('form')
   const plan=form.querySelector('#plan')
   if(plan){
    if(!plan.querySelector('[data-bundle]')){
     const option=new Option(tr('Integración empresarial','Business integration'))
     option.dataset.bundle='true'
     plan.add(option)
    }
    plan.querySelector('[data-bundle]').selected=true
   }
   const msg=form.elements.mensaje
   if(!msg.value.trim())msg.value=tr('Me interesa integrar los productos de Arcova con las herramientas de mi negocio.','I’d like to connect Arcova products with my business tools.')
   msg.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 draw()
 new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 if(location.hash==='#productos')host.scrollIntoView({behavior:'instant'})
})()
