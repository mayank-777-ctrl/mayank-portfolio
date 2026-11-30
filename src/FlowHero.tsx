import {useLayoutEffect, useRef} from 'react'
import type {CSSProperties, MouseEvent, PointerEvent} from 'react'
import {ArrowDown, ArrowUpRight} from 'lucide-react'
import {gsap} from 'gsap'
import {education, profile} from './content'

const cuts = [
  '0,0 30,0 43,59 34,75 0,64',
  '30,0 63,0 54,47 43,59',
  '63,0 86,0 74,54 54,47',
  '86,0 100,0 100,100 81,100 74,54',
  '0,64 34,75 43,59 54,47 74,54 81,100 0,100',
]
const directions = [[-1,-1],[0,-1],[1,-1],[1,1],[-1,1]]

function Inscription(){
  return <div className="inscription"><span>{profile.title}</span><strong>Mayank<br/><b className="name-accent">Gupta.</b></strong><p>{profile.intro}</p></div>
}

export function FlowHero() {
  const slab = useRef<HTMLDivElement>(null)
  const scatter = useRef<gsap.core.Timeline | null>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const tilt = useRef<((yaw: number, pitch: number) => void) | null>(null)
  const navigating = useRef(false)

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const yaw = gsap.quickTo(slab.current, 'rotationY', {duration: 0.42, ease: 'power3.out'})
      const pitch = gsap.quickTo(slab.current, 'rotationX', {duration: 0.42, ease: 'power3.out'})
      tilt.current = (x, y) => { yaw(x); pitch(y) }
      const pieces = slab.current!.querySelectorAll('.shard')
      const assemble = gsap.from(pieces, {
        xPercent: i => directions[i][0] * 6,
        yPercent: i => directions[i][1] * 7,
        rotation: i => directions[i][0] * 3,
        opacity: 0, duration: 0.85, stagger: 0.045,
        ease: 'power3.out', clearProps: 'transform,opacity',
      })
      scatter.current = gsap.timeline({paused: true})
        .to(pieces, {
          xPercent: i => directions[i][0] * 13,
          yPercent: i => directions[i][1] * 16,
          rotation: i => directions[i][0] * 7,
          opacity: 0, duration: 0.42, stagger: 0.025, ease: 'power2.in',
          onStart: () => { assemble.progress(1) },
        })
        .call(() => {
          navigating.current = true
          link.current?.click()
          navigating.current = false
        })
        .to(pieces, {xPercent: 0, yPercent: 0, rotation: 0, opacity: 1,
          duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity'}, '+=0.12')
      return () => { scatter.current = null; tilt.current = null }
    })
    return () => motion.revert()
  }, [])

  function explore(event: MouseEvent<HTMLAnchorElement>) {
    if (navigating.current || !scatter.current || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    if (!scatter.current.isActive()) scatter.current.restart()
  }

  function illuminate(event: PointerEvent<HTMLDivElement>) {
    if(event.pointerType!=='mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el=event.currentTarget
    const bounds=el.getBoundingClientRect()
    const x=(event.clientX-bounds.left)/bounds.width
    const y=(event.clientY-bounds.top)/bounds.height
    tilt.current?.((x-.5)*4, (.5-y)*4)
    el.style.setProperty('--glint',x*100+'% '+y*100+'%')
  }
  return <section id="home" className="glass-home wrap">
    <div className="shard-field" ref={slab} onPointerMove={illuminate} onPointerLeave={e=>{tilt.current?.(0,0);e.currentTarget.style.removeProperty('--glint')}}>
      <div className="sr-copy"><h1>{profile.name}</h1><p>{profile.title}. {profile.intro}</p></div>
      {cuts.map((cut,i)=><div key={cut} aria-hidden="true" className={'shard shard-'+i} style={{'--cut':'polygon('+cut.split(' ').map(p=>p.split(',').join('% ')+'%').join(',')+')','--dx':directions[i][0], '--dy':directions[i][1]} as CSSProperties}>
        <div className="glass-caustic"/>
        <Inscription/>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id={'rim-'+i} x2="0.8" y2="1"><stop stopColor="#e1dfeb"/><stop offset=".31" stopColor="#686c78"/><stop offset=".57" stopColor="#bbb6c9"/><stop offset=".8" stopColor="#454851"/><stop offset="1" stopColor="#aaa6bb"/></linearGradient></defs>
          <polygon points={cut} fill="none" stroke="#0e0e14" strokeWidth="7" vectorEffect="non-scaling-stroke"/>
          <polygon points={cut} fill="none" stroke={'url(#rim-'+i+')'} strokeWidth="3" vectorEffect="non-scaling-stroke"/>{cut.split(' ').map((point, edge, points) => {
            const [x1, y1] = point.split(',')
            const [x2, y2] = points[(edge + 1) % points.length].split(',')
            const ends = {x1, y1, x2, y2}
            return <g key={edge} className="seam-edge">
              <line {...ends} stroke="transparent" strokeWidth="24" vectorEffect="non-scaling-stroke" className="seam-target"/>
              <line {...ends} vectorEffect="non-scaling-stroke" className="seam-light"/>
            </g>
          })}</svg>
      </div>)}
      <div className="glass-actions"><a className="button bright" href="#work" ref={link} onClick={explore}>Explore work <ArrowDown size={16}/></a><a href="#contact" className="quiet">Get in touch <ArrowUpRight size={16}/></a></div>
    </div>
    <nav className="profile-index" aria-label="Profile highlights">
      <a href="#about"><small>About Mayank</small><strong>How I approach AI</strong><ArrowUpRight size={16}/></a>
      <a href="#education"><small>Studying at</small><strong>{education[0][1]} &amp; Newton School of Technology</strong><ArrowUpRight size={16}/></a>
      <a href="#work"><small>Research focus</small><strong>Exploring language models</strong><ArrowUpRight size={16}/></a>
    </nav>
  </section>
}
