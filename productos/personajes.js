// One renderer per page. Keep the original illustration until the first frame succeeds.
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const docs = document.body.classList.contains('docs')
const hero = document.querySelector('figure')
const example = document.querySelector('#example')
const en = document.documentElement.lang === 'en'
if (!motion.matches && document.createElement('canvas').getContext('webgl2')) {
  start().catch(console.warn)
}
async function start(){
  const T = await import('./motor.js')
  const name = docs ? 'documentos' : 'cotiza'
  const model = await new T.GLTFLoader().loadAsync('/productos/'+name+'.glb')
  const renderer = new T.WebGLRenderer({antialias:true,alpha:true})
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden','true')
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-4,4,4,-4,.1,60)
  camera.position.set(3.8,5.6,14)
  camera.lookAt(0,docs?-.26:.04,docs?.35:.8)
  const studio = new T.RoomEnvironment()
  const pm = new T.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(studio,.04).texture
  studio.dispose()
  pm.dispose()
  scene.environmentIntensity=.57
  const key = new T.DirectionalLight(0xfffaff,1.45)
  key.position.set(-4,6,4)
  scene.add(model.scene,key,new T.HemisphereLight(0xfffaff,0xe5cbff,.65))
  const ink = new T.MeshBasicMaterial({color:0x561296})
  ink.onBeforeCompile = shader=>{
    shader.vertexShader='varying vec3 point;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npoint=position;')
    shader.fragmentShader='varying vec3 point;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float grit=fract(sin(dot(floor(point*88.),vec3(13.,37.,73.)))*4375.3);
      if(grit>.96) discard;
      diffuseColor.rgb+=vec3(.11,.05,.18)*grit*grit;`)
  }
  model.scene.traverse(o=>{
    if(o.material?.name==='Lens') Object.assign(o.material,{transparent:true,opacity:.26,depthWrite:false})
    if(o.material?.name==='Crayon') o.material=ink
  })
  const mixer = new T.AnimationMixer(model.scene)
  // Blender exports one clip per moving part. Blend the idle and gesture ranges together.
  const tracks = model.animations.map(clip=>[
    mixer.clipAction(clip).play(), mixer.clipAction(clip.clone()).play()
  ])
  function pose(time,elapsed){
    const weight=Math.max(0,Math.min(1,elapsed/.1,(2-elapsed)/.18))
    for(const [idle,gesture] of tracks){
      idle.time=1/30+time%4
      idle.weight=1-weight
      gesture.time=1/30+4+Math.min(1.99,elapsed)
      gesture.weight=weight
    }
    mixer.update(0)
  }
  function slot(el){
    const s=document.createElement('span')
    s.className='actor'
    s.setAttribute('aria-hidden','true')
    el.append(s)
    return s
  }
  const main=slot(hero)
  const plans=docs && slot(document.querySelector('#planes h2'))
  let demo=docs && slot(example.querySelector('.dark h3'))
  let active, paused=false, t=0, last=0, action=-1, next=5, nod=0
  function paint(s){
    const w=s.clientWidth,h=s.clientHeight
    const zoom=Math.max((s===main && innerWidth<=710 ? 7.73 : 7.94)/w,6.36/h)
    camera.right=w*zoom/2
    camera.top=h*zoom/2
    camera.left=-camera.right
    camera.bottom=-camera.top
    camera.updateProjectionMatrix()
    const scale=Math.min(Math.max(devicePixelRatio,1.6),2,1080/w)
    renderer.setSize(Math.round(w*scale),Math.round(h*scale),false)
    renderer.render(scene,camera)
  }
  let still
  if(docs){
    paint(plans)
    still='url('+canvas.toDataURL()+')'
    demo.style.backgroundImage=plans.style.backgroundImage=still
  }
  const btn=document.createElement('button')
  btn.className='motion'
  function label(){
    btn.textContent=paused?'▶':'Ⅱ'
    btn.title=paused?(en?'Play animation':'Reproducir animación'):(en?'Pause animation':'Pausar animación')
    btn.setAttribute('aria-label',btn.title)
  }
  label()
  hero.append(btn)
  const observer=new MutationObserver(()=>{
    visibility.unobserve(demo)
    demo=slot(example.querySelector('.dark h3'))
    visibility.observe(demo)
    demo.style.backgroundImage=still
    update()
  })
  if(docs)observer.observe(example,{childList:true})
  let raf
  function update(entries){
    const focus=innerHeight*.46
    let best=Infinity, target
    for(const s of [main,demo,plans].filter(Boolean)){
      const r=s.getBoundingClientRect()
      if(r.bottom<=0||r.top>=innerHeight||!r.width)continue
      const d=Math.abs(r.top+r.height/2-focus)
      if(d<best){target=s;best=d}
    }
    if(active===target && Array.isArray(entries))return
    cancelAnimationFrame(raf)
    if(active!==target){
      active=target
      action=-1
      nod=t
      if(active)active.append(canvas)
    }
    if(active&&!document.hidden){
      paint(active)
      last=performance.now()
      if(!paused)raf=requestAnimationFrame(frame)
    }
  }
  function frame(now){
    raf=requestAnimationFrame(frame)
    if(now-last<15)return
    t+=Math.min(.1,(now-last)/1000)
    last=now
    if(active===main&&t>=next){action=t;next=t+10}
    const elapsed=t-action
    pose(t,action<0?2:elapsed)
    model.scene.rotation.z=.11*Math.sin(Math.min(1,(t-nod)/.65)*Math.PI*2)
    renderer.render(scene,camera)
  }
  btn.onclick=()=>{paused=!paused;document.body.classList.toggle('paused',paused);label();update()}
  document.addEventListener('input',e=>{
    if(!paused&&example.contains(e.target)){
      if(docs)nod=t
      else if(t-action>.65||action<0)action=t
    }
  })
  document.addEventListener('click',e=>{
    if(paused)return
    if(e.target.closest('#confirm,#copy,.switch button'))action=t
    if(e.target.closest('[data-sector],#csv'))nod=t
  })
  const visibility=new IntersectionObserver(update,{threshold:[0,.25,.5,.75,1]})
  visibility.observe(main)
  if(docs){visibility.observe(demo);visibility.observe(plans)}
  window.addEventListener('resize',update)
  document.addEventListener('visibilitychange',update)
  function stop(){
    cancelAnimationFrame(raf)
    visibility.disconnect()
    observer.disconnect()
    window.removeEventListener('resize',update)
    document.removeEventListener('visibilitychange',update)
    for(const el of [btn,demo,plans,main])el?.remove()
    renderer.dispose()
  }
  canvas.addEventListener('webglcontextlost',stop,{once:true})
  motion.addEventListener('change',stop,{once:true})
  update()
  if(motion.matches)stop()
}
