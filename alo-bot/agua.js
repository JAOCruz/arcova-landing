// A single clip carries color and transparency at the same timecode.
// Keep the original transparent still until we have actually drawn a frame.
function prepareArm(video){
  const holder=video.parentElement
  const canvas=holder.querySelector('canvas')
  let gl,program,callback,now=-1,texture
  const useFrame=typeof video.requestVideoFrameCallback==='function'
  const vertex=`attribute vec2 xy; varying vec2 uv;
   void main(){gl_Position=vec4(xy,0.,1.);uv=vec2(xy.x,-xy.y)*.5+.5;}`
  const fragment=`precision highp float; varying vec2 uv; uniform sampler2D clip;
   void main(){
    vec2 t=vec2(uv.x,clamp(uv.y,.002,.998)*.5);
    vec3 rgb=texture2D(clip,t).rgb;
    float a=clamp((texture2D(clip,t+vec2(0.,.5)).r-.025)/.95,0.,1.);
    gl_FragColor=vec4(rgb*a,a);
   }`
  function compile(type,code){
    const s=gl.createShader(type)
    gl.shaderSource(s,code);gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(program,s);gl.deleteShader(s)
  }
  function init(){
    gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true,powerPreference:'low-power'})
    if(!gl)return false
    program=gl.createProgram()
    compile(gl.VERTEX_SHADER,vertex);compile(gl.FRAGMENT_SHADER,fragment)
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false
    gl.useProgram(program)
    const p=gl.getAttribLocation(program,'xy')
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
    texture=gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,texture)
    for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
    gl.viewport(0,0,canvas.width,canvas.height)
    return true
  }
  function stop(){
    if(callback!=null){
      if(useFrame)video.cancelVideoFrameCallback(callback)
      else cancelAnimationFrame(callback)
    }
    callback=null
  }
  function fallback(){
    stop();holder.classList.remove('rendering')
    video.dataset.still='true';video.pause()
  }
  function draw(){
    callback=null
    if(video.paused||video.dataset.still)return
    try{
      if(video.readyState>=2 && video.currentTime!==now){
        if(!gl&&!init())return fallback()
        if(video.videoHeight!==canvas.height*2||video.videoWidth!==canvas.width)return fallback()
        now=video.currentTime
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video)
        gl.drawArrays(gl.TRIANGLES,0,3)
        if(!holder.classList.contains('rendering')){
          if(gl.getError()!==gl.NO_ERROR)return fallback()
          holder.classList.add('rendering')
        }
      }
    }catch{fallback();return}
    callback=useFrame?video.requestVideoFrameCallback(draw):requestAnimationFrame(draw)
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
  canvas.addEventListener('webglcontextrestored',()=>{gl=null;now=-1;delete video.dataset.still;sync()})
  video.addEventListener('playing',()=>{stop();draw()})
  video.addEventListener('pause',stop)
  video.addEventListener('error',fallback)
}
function aquarium(container){
 const water=container.querySelector('.surface')
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 let frame=0,px=0,py=0
 function move(){
   frame=0
   if(container.classList.contains('still'))return
   const rect=container.getBoundingClientRect()
   water.style.setProperty('--x',px-rect.left+'px')
   water.style.setProperty('--y',py-rect.top+'px')
   water.classList.add('shine')
 }
 container.addEventListener('pointermove',e=>{
   if(!fine.matches||e.pointerType==='touch'||container.classList.contains('still'))return
   px=e.clientX;py=e.clientY
   if(!frame)frame=requestAnimationFrame(move)
 },{passive:true})
 container.addEventListener('pointerleave',()=>{water.classList.remove('shine');cancelAnimationFrame(frame);frame=0})
}
