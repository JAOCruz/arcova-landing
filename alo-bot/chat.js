// A local guided conversation. No message or order leaves this page.
;(()=>{
 const thread=$('#threadChat'), choices=$('#chatChoices'), brief=$('#briefChat')
 let quantity=0, finish='', corrected=false
 function element(parent,tag,text,cls=''){
   const el=document.createElement(tag)
   el.textContent=text
   el.className=cls
   parent.append(el)
   return el
 }
 function addChoice(label,select){
   const button=element(choices,'button',label)
   button.type='button'
   button.onclick=()=>{
     select()
     render()
     const next=choices.firstElementChild
     next.focus({preventScroll:true})
     if(choices.getBoundingClientRect().bottom>innerHeight-12)
       choices.scrollIntoView({block:'nearest',behavior:reduce.matches?'instant':'smooth'})
   }
 }
 function render(){
   thread.replaceChildren()
   choices.replaceChildren()
   brief.replaceChildren()
   const material=finish==='matte'?tr('Mate','Matte'):tr('Brillante','Glossy')
   const fields=[
     [tr('Producto','Product'),quantity?tr('Etiquetas','Labels'):'—'],
     [tr('Medidas','Size'),quantity?'5 × 5 cm':'—'],
     [tr('Cantidad','Quantity'),quantity||'—'],
     [tr('Acabado','Finish'),finish?material:'—']
   ]
   for(const [label,value] of fields){
     const row=element(brief,'div','')
     element(row,'dt',label)
     element(row,'dd',value)
   }
   const say=(text,mine=false)=>element(thread,'p',text,mine?'mine':'reply')
   const request=tr('Quiero 500 etiquetas de 5 × 5 cm.','I need 500 labels, 5 × 5 cm.')
   const change=tr('Mejor que sean 750.','Make that 750, please.')
   say(tr('¡Buen día! ¿Qué le gustaría cotizar?','Good morning! What would you like a quote for?'))
   if(!quantity)return addChoice(request,()=>quantity=500)
   say(request,true)
   say(tr('¿Las prefiere mate o brillantes?','Would you like a matte or glossy finish?'))
   if(!finish){
     addChoice(tr('Mate','Matte'),()=>finish='matte')
     addChoice(tr('Brillantes','Glossy'),()=>finish='gloss')
     return
   }
   say(material,true)
   if(!corrected){
     say(tr('Anoté 500. ¿Quiere cambiar la cantidad?','I have 500 down. Would you like to change the quantity?'))
     addChoice(change,()=>{quantity=750;corrected=true})
     addChoice(tr('Dejar 500','Keep 500'),()=>corrected=true)
     return
   }
   say(quantity===750?change:tr('Dejemos las 500.','Let’s keep 500.'),true)
   say(tr('Listo. '+quantity+' etiquetas de 5 × 5 cm con acabado '+material.toLowerCase()+'. El equipo revisará su solicitud.', 'All set. '+quantity+' labels, 5 × 5 cm, with a '+material.toLowerCase()+' finish. The team will review your request.'))
   element(choices,'a',tr('Ver ficha','View summary')).href='#briefChat'
   element(choices,'a',tr('Ver planes ↓','See plans ↓')).href='#planes'
 }
 $('#resetChat').onclick=()=>{quantity=0;finish='';corrected=false;render()}
 document.addEventListener('alo-language',render)
 render()
})()

;(()=>{
 const channels=all('.channels button')
 function select(active){
   for(const button of channels){
     button.setAttribute('aria-pressed',String(button===active))
     document.getElementById(button.getAttribute('aria-controls')).hidden=button!==active
   }
 }
 channels.forEach(button=>button.addEventListener('click',()=>select(button)))
 $('#whatsapp').addEventListener('click',e=>{
   if(e.target.closest('a[href="#planes"]')) select(channels[0])
 })
})()
