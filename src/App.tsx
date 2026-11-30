import {HeadingText} from './HeadingText'
import {IntroOverlay} from './IntroOverlay'
import {useProjectEntrance} from './useProjectEntrance'
import {useSmoothScroll} from './useSmoothScroll'
import {FlowHero} from './FlowHero'
import {gsap} from 'gsap'
import {SplitText} from 'gsap/SplitText'
import {useLayoutEffect,useEffect,useRef,useState} from 'react'
import {ArrowRight,ArrowUp,ArrowUpRight,Menu,X} from 'lucide-react'
import {profile,projects,skills,education} from './content'
import {ProjectCover,ProjectDialog,popProjectCard} from './Project'
gsap.registerPlugin(SplitText)
const sections=['Home','Work','About','Education','Skills','Contact']
function Navigation(){
 const [open,setOpen]=useState(false),[active,setActive]=useState('home')
 const toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{const change=()=>{const current=sections.filter(n=>(document.getElementById(n.toLowerCase())?.getBoundingClientRect().top??Infinity)<innerHeight*.46);setActive((current.at(-1)||'Home').toLowerCase())};change();addEventListener('scroll',change,{passive:true});return()=>removeEventListener('scroll',change)},[])
 return <header onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}><div className="wrap nav"><a className="brand" href="#home" aria-label={profile.name+' home'}><svg className="brand-mark" width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><defs><linearGradient id="mg-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#cabeee"/><stop offset="1" stopColor="#bce8dd"/></linearGradient></defs><rect x="1.25" y="1.25" width="33.5" height="33.5" rx="8.5" fill="#17171d" stroke="url(#mg-grad)" strokeOpacity="0.45" strokeWidth="1.25"/><path d="M8.5 24.5V11.5L13.5 18.5L18.5 11.5V24.5" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M27.5 14.2C26.5 12.5 24.8 11.5 22.8 11.5C19.8 11.5 17.8 14 17.8 18C17.8 22 19.8 24.5 22.9 24.5C25.4 24.5 27.3 22.9 27.5 20.3V18.2H23.2" stroke="url(#mg-grad)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg><i/> <span>{profile.name}</span></a><nav id="nav-links" aria-label="Main" className={open?'open':''}>{sections.map(n=><a key={n} aria-current={active===n.toLowerCase()?'location':undefined} onClick={()=>setOpen(false)} href={'#'+n.toLowerCase()}><span>{n}</span></a>)}</nav><button ref={toggle} className="menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
function Label({children}:{children:React.ReactNode}){return <div className="label"><i/>{children}</div>}
export function App(){
 const [selected,setSelected]=useState<typeof projects[number]|null>(null)
 const skillList = useRef<HTMLDivElement>(null)
 useLayoutEffect(() => {
   const motion = gsap.matchMedia()
   motion.add('(prefers-reduced-motion: no-preference)', () => {
     const education = document.querySelector<HTMLElement>('#education')
     const hero = document.querySelector<HTMLElement>('.glass-home')
     if (education) gsap.fromTo(education, {'--edu-progress': 0}, {
       '--edu-progress': 1, ease: 'none',
       scrollTrigger: {trigger: education, start: 'top 75%', end: 'bottom 45%', scrub: true},
     })
     if (hero) gsap.fromTo(hero, {'--scroll-glint': '-22%'}, {
       '--scroll-glint': '125%', ease: 'none',
       scrollTrigger: {trigger: hero, start: 'top top', end: 'bottom 15%', scrub: true},
     })
     gsap.fromTo(document.documentElement, {'--page-progress': 0}, {
       '--page-progress': 1, ease: 'none',
       scrollTrigger: {trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true},
     })
     document.querySelectorAll('#about h2, #about .story > p, #about .story > h3, #skills h2, #skills .skill > *, #education h2, #education .row > *, #contact h2, #contact > p').forEach(text => {
       SplitText.create(text, {
         type: 'lines', autoSplit: true,
         onSplit: split => gsap.from(split.lines, {
           clipPath: 'inset(0 100% 0 0)', duration: 1, stagger: 1, ease: 'none',
           scrollTrigger: {trigger: text, start: 'top 92%', end: 'clamp(bottom 72%)', scrub: 0.15},
         }),
       })
     })
     const cards = skillList.current!.querySelectorAll('.skill')
     gsap.from(cards, {
       y: i => -12 * i, z: i => -14 * i, rotationX: 12, rotationY: -4,
       transformOrigin: 'center top', stagger: 0.08, ease: 'power2.out',
       scrollTrigger: {trigger: skillList.current, start: 'top 92%', end: 'center 55%', scrub: 0.3},
     })
   })
   return () => motion.revert()
 }, [])
 const gallery=useProjectEntrance()
 const educationList=useProjectEntrance()
 useSmoothScroll(selected !== null)
 return <><IntroOverlay/><a className="skip" href="#main">Skip to content</a><Navigation/><div className="nav-curtain" aria-hidden="true"><i/><i/><i/></div><main id="main"><FlowHero/>
 <section id="work" className="wrap section"><div className="section-title"><h2><HeadingText text="Selected work." /></h2><span className="mono">{String(projects.length).padStart(2,'0')} PROJECTS</span></div><div className="projects" ref={gallery}>{projects.map((p,i)=><article key={p.id}><button className="project"
      onPointerEnter={event=>{if(event.pointerType==='mouse')popProjectCard(event.currentTarget)}}
      onFocus={event=>{if(event.currentTarget.matches(':focus-visible'))popProjectCard(event.currentTarget)}}
      onPointerDown={event=>{if(event.pointerType!=='mouse')popProjectCard(event.currentTarget)}}
      onClick={()=>setSelected(p)}><ProjectCover index={i}/><div className="project-info"><small>{p.category}</small><h3><HeadingText text={p.name} /></h3><p>{p.description}</p><div className="project-line"><span>{p.tech}</span><span className="case-link">View project <ArrowUpRight size={15}/></span></div></div></button></article>)}</div></section>
 <section id="about" className="wrap section split"><div><h2><HeadingText text="Behind the work." /></h2></div><div className="story">{profile.photo&&<img className="about-photo" src={profile.photo} alt={profile.name}/>}<p>{profile.bio}</p><p>{profile.interests}</p></div></section>
 <section id="education" className="wrap section split" aria-labelledby="education-title"><h2 id="education-title"><HeadingText text="Education." /></h2><div ref={educationList}>{education.map(([d,n,q])=><div className="row" key={n}><small>{d}</small><strong>{n}</strong><span>{q}</span></div>)}</div></section>
 <section id="skills" className="wrap section split"><div><h2><HeadingText text="Skills & tools." /></h2></div><div className="skill-stack" ref={skillList}>{skills.map(([k,v])=><div key={k} className="skill"><h3><HeadingText text={k} /></h3><p>{v}</p></div>)}</div></section>
 <section id="contact" className="wrap section contact"><Label>Contact</Label><h2><HeadingText text="Let’s talk." /></h2><p>For project questions and collaborations, find me on {profile.email?'email or GitHub':'GitHub'}.</p><div className="actions">{profile.email&&<a className="button bright" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(profile.email)} target="_blank" rel="noopener noreferrer">{profile.email} <ArrowRight size={16}/></a>}<a className="button bright" href={profile.github}>GitHub profile <ArrowUpRight size={16}/></a>{profile.linkedin&&<a className="quiet" href={profile.linkedin}>LinkedIn <ArrowUpRight size={15}/></a>}</div></section></main><footer className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span><a href={profile.github}>GitHub ↗</a><a href="#home">Back to top <ArrowUp size={14}/></a></footer>{selected&&<ProjectDialog project={selected} close={()=>setSelected(null)}/>}</>
}
