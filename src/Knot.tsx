import {useEffect, useRef, useState} from 'react'
import {Pause, Play} from 'lucide-react'

// A trefoil swept with a circular tube. Surface normals drive the metallic reflections.
const vertex = `
attribute vec2 uv;
uniform float angle;
uniform vec2 scale;
varying vec3 normal;
varying float strand;
vec3 curve(float t){
  float r = 2.0 + .72*cos(3.0*t);
  return vec3(r*cos(2.0*t), r*sin(2.0*t), 1.1*sin(3.0*t));
}
vec3 rotateView(vec3 p){
  float c=cos(angle), s=sin(angle);
  p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
  p.yz=mat2(.81,.586,-.586,.81)*p.yz;
  p.xy=mat2(.94,.341,-.341,.94)*p.xy;
  return p;
}
void main(){
  float t=uv.x*6.2831853, v=uv.y*6.2831853;
  vec3 tangent=normalize(curve(t+.001)-curve(t-.001));
  vec3 side=normalize(cross(tangent,vec3(0,0,1)));
  vec3 n=side*cos(v)+cross(tangent,side)*sin(v);
  vec3 p=rotateView(curve(t)+.63*n);
  normal=rotateView(n);
  strand=uv.x;
  gl_Position=vec4(p.xy*scale,-p.z*.15,1.);
}`
const fragment = `
precision mediump float;
varying vec3 normal;
varying float strand;
void main(){
  vec3 n=normalize(normal);
  float light=dot(n,vec3(-.41,.77,.42));
  float shine=exp(-pow(abs(light-.46)/.17,2.));
  float ribs=.65+.35*cos(strand*6.2831853*92.);
  float silver=(.14+.66*shine+.16*max(0.,n.y)+.11*max(0.,n.z))*ribs;
  float green=pow(max(0.,dot(n,vec3(-.85,-.48,.15))),4.);
  gl_FragColor=vec4(vec3(silver)+green*vec3(.34,.53,.02),1.);
}`

export function Knot(){
  const canvas=useRef<HTMLCanvasElement>(null)
  const [paused,setPaused]=useState(false)
  const [ready,setReady]=useState(false)
  const pauseRef=useRef(false)
  useEffect(()=>{pauseRef.current=paused},[paused])
  useEffect(()=>{
    const el=canvas.current!
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let release=()=>{}
    function setup(){
      release()
      setReady(false)
      if(motion.matches)return
      const gl=el.getContext('webgl',{alpha:true,antialias:true})
      if(!gl)return
      const program=gl.createProgram()
      if(!program)return
      for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
        const shader=gl.createShader(type)!
        gl.shaderSource(shader,source)
        gl.compileShader(shader)
        gl.attachShader(program,shader)
        gl.deleteShader(shader)
      }
      gl.linkProgram(program)
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return}
      gl.useProgram(program)
      const u=180,v=32,points=[],indices=[]
      for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){
        points.push(i/u,j/v)
        if(i<u&&j<v){
          const a=i*(v+1)+j,b=a+v+1
          indices.push(a,b,a+1,b,b+1,a+1)
        }
      }
      const vertices=gl.createBuffer(),faces=gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER,vertices)
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW)
      const attr=gl.getAttribLocation(program,'uv')
      gl.enableVertexAttribArray(attr)
      gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,faces)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW)
      gl.enable(gl.DEPTH_TEST)
      const angle=gl.getUniformLocation(program,'angle'),scale=gl.getUniformLocation(program,'scale')
      let frame=0,last=0,rotation=0,scrollTurn=0,visible=false
      const hero=el.closest("section")
      function draw(now:number){
        if(!visible||document.hidden)return
        frame=requestAnimationFrame(draw)
        if(now-last<33)return
        if(!pauseRef.current){
          rotation+=Math.min(now-last,50)*.00013
          const progress=Math.min(1,Math.max(0,window.scrollY/Math.max(1,heroHeight)))
          scrollTurn=progress*1.35
        }
        last=now
        if(pauseRef.current && el.width===width && el.height===height && !needsDraw)return
        needsDraw=false
        if(el.width!==width)el.width=width
        if(el.height!==height)el.height=height
        gl!.viewport(0,0,width,height)
        gl!.uniform2f(scale,Math.min(.285,.36*height/width),Math.min(.36,.285*width/height))
        gl!.uniform1f(angle,rotation+scrollTurn)
        gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT)
        gl!.drawElements(gl!.TRIANGLES,indices.length,gl!.UNSIGNED_SHORT,0)
      }
      let width=1,height=1,heroHeight=1,needsDraw=true
      function resize(){
        heroHeight=hero?.offsetHeight || innerHeight
        const ratio=Math.min(devicePixelRatio,1.5)
        width=Math.max(1,Math.round(el.clientWidth*ratio))
        height=Math.max(1,Math.round(el.clientHeight*ratio))
        needsDraw=true
      }
      function restart(){cancelAnimationFrame(frame);last=0;if(visible&&!document.hidden)frame=requestAnimationFrame(draw)}
      const size=new ResizeObserver(resize),observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()})
      resize();size.observe(el);observer.observe(el)
      document.addEventListener('visibilitychange',restart)
      setReady(true)
      release=()=>{
        cancelAnimationFrame(frame);size.disconnect();observer.disconnect()
        document.removeEventListener('visibilitychange',restart)
        gl.deleteBuffer(vertices);gl.deleteBuffer(faces);gl.deleteProgram(program)
      }
    }
    function lost(event:Event){event.preventDefault();release();release=()=>{};setReady(false)}
    setup()
    motion.addEventListener('change',setup)
    el.addEventListener('webglcontextlost',lost)
    el.addEventListener('webglcontextrestored',setup)
    return ()=>{release();motion.removeEventListener('change',setup);el.removeEventListener('webglcontextlost',lost);el.removeEventListener('webglcontextrestored',setup)}
  },[])
  return <><img className={ready?'knot-still hidden-still':'knot-still'} src="./knot.webp" width="980" height="854" alt="A ribbed metallic trefoil knot with lime reflections"/><canvas ref={canvas} className="knot-canvas" aria-hidden="true"/>{ready&&<button className="motion-control" aria-label={paused?'Play sculpture rotation':'Pause sculpture rotation'} onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>}</>
}
