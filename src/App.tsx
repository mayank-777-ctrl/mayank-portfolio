import {HeadingText} from './HeadingText'
import {useProjectEntrance} from './useProjectEntrance'
import {useSmoothScroll} from './useSmoothScroll'
import {FlowHero} from './FlowHero'
import {gsap} from 'gsap'
import {SplitText} from 'gsap/SplitText'
import {useLayoutEffect,useEffect,useRef,useState} from 'react'
import {ArrowRight,ArrowUp,ArrowUpRight,Menu,X} from 'lucide-react'
import {profile,projects,skills,highlights} from './content'
import {ProjectCover,ProjectDialog,popProjectCard} from './Project'
gsap.registerPlugin(SplitText)
const sections=['Home','Work','About','Education','Skills','Contact']
function Navigation(){
 const [open,setOpen]=useState(false),[active,setActive]=useState('home')
 const toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{const change=()=>{const current=sections.filter(n=>(document.getElementById(n.toLowerCase())?.getBoundingClientRect().top??Infinity)<innerHeight*.46);setActive((current.at(-1)||'Home').toLowerCase())};change();addEventListener('scroll',change,{passive:true});return()=>removeEventListener('scroll',change)},[])
 return <header onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}><div className="wrap nav"><a className="brand" href="#home" aria-label={profile.name+' home'}><b>mg<span>.</span></b><i/> <span>{profile.name}</span></a><nav id="nav-links" aria-label="Main" className={open?'open':''}>{sections.map(n=><a key={n} aria-current={active===n.toLowerCase()?'location':undefined} onClick={()=>setOpen(false)} href={'#'+n.toLowerCase()}><span>{n}</span></a>)}</nav><button ref={toggle} className="menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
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
     if (education) {
       SplitText.create(education.querySelector('p')!, {
         type: 'lines', autoSplit: true,
         onSplit: split => gsap.from(split.lines, {
           opacity: .54, y: 8, stagger: .25, ease: 'none',
           scrollTrigger: {trigger: education, start: 'top 76%', end: 'center 54%', scrub: .3},
         }),
       })
     }
     if (hero) gsap.fromTo(hero, {'--scroll-glint': '-22%'}, {
       '--scroll-glint': '125%', ease: 'none',
       scrollTrigger: {trigger: hero, start: 'top top', end: 'bottom 15%', scrub: true},
     })
     document.querySelectorAll('#about h2, #about .story > p, #about .story > h3, #skills h2, #skills .skill > *, #contact h2, #contact > p').forEach(text => {
       SplitText.create(text, {
         type: 'lines', autoSplit: true,
         onSplit: split => gsap.from(split.lines, {
           clipPath: 'inset(0 100% 0 0)', duration: 1, stagger: 1, ease: 'none',
           scrollTrigger: {trigger: text, start: 'top 92%', end: 'clamp(bottom 72%)', scrub: 0.15},
         }),
       })
     })
     document.querySelectorAll('.sticker-stage').forEach(stage => {
       gsap.fromTo(stage.querySelector('.sticker-card'),
       {xPercent: -45, yPercent: 52, rotation: -24, scale: 0.78},
       {xPercent: 45, yPercent: -48, rotation: 10, scale: 1.06, ease: 'none',
        scrollTrigger: {trigger: stage, start: 'top 95%', end: 'bottom 10%', scrub: 0.35}})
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
 useSmoothScroll(selected !== null)
 return <><a className="skip" href="#main">Skip to content</a><Navigation/><div className="nav-curtain" aria-hidden="true"><i/><i/><i/></div><main id="main"><FlowHero/>
 <div className="sticker-stage python-stage">
   <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
     <filter id="python-cutout" colorInterpolationFilters="sRGB">
       <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 -4 0 0" result="warm"/>
       <feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 4 0 0" result="cool"/>
       <feComposite in="warm" in2="cool" operator="over" result="silhouette"/>
       <feComposite in="SourceGraphic" in2="silhouette" operator="in"/>
     </filter>
   </svg>
   <div className="sticker-card"><span>Python</span><img src={new URL('./python-sticker.png?inline', import.meta.url).href} alt="Python" width="447" height="447" /></div>
   <p className="sticker-title">What I work with.</p>
   <p className="sticker-caption">I use Python to explore data and see how language models make predictions.</p>
 </div>
 <section id="work" className="wrap section"><div className="section-title"><h2><HeadingText text="Selected work." /></h2><span className="mono">{String(projects.length).padStart(2,'0')} PROJECTS</span></div><div className="projects" ref={gallery}>{projects.map((p,i)=><article key={p.id}><button className="project"
      onPointerEnter={event=>{if(event.pointerType==='mouse')popProjectCard(event.currentTarget)}}
      onFocus={event=>{if(event.currentTarget.matches(':focus-visible'))popProjectCard(event.currentTarget)}}
      onPointerDown={event=>{if(event.pointerType!=='mouse')popProjectCard(event.currentTarget)}}
      onClick={()=>setSelected(p)}><ProjectCover index={i}/><div className="project-info"><small>{p.category}</small><h3><HeadingText text={p.name} /></h3><p>{p.description}</p><div className="project-line"><span>{p.tech}</span><span className="case-link">View project <ArrowUpRight size={15}/></span></div></div></button></article>)}</div></section>
 <div className="sticker-stage">
   <div className="sticker-card"><span>Version control</span><img src={new URL('./ribbon.png?inline', import.meta.url).href} alt="GitHub" width="512" height="512" /></div>
   <p className="sticker-title">Behind the code.</p>
 </div>
 <section id="about" className="wrap section split"><div><h2><HeadingText text="Behind the work." /></h2></div><div className="story">{profile.photo&&<img className="about-photo" src={profile.photo} alt={profile.name}/>}<p>{profile.bio}</p><p>{profile.interests}</p><h3><HeadingText text="Recognition" /></h3>{highlights.map(h=><p key={h}>{h}</p>)}</div></section>
 <section id="education" className="wrap education-story" aria-labelledby="education-title">
   <h2 id="education-title">Education</h2>
   <p>I’m pursuing a B.S. in Artificial Intelligence and Data Science at <em>IIT Jodhpur</em> and a B.Tech in AI/ML at <em>Newton School of Technology</em> in Pune. In 2025, I completed my CBSE higher secondary studies in science at <em>St. Thomas School</em>.</p>
 </section>
 <section id="skills" className="wrap section split"><div><h2><HeadingText text="Skills & tools." /></h2></div><div className="skill-stack" ref={skillList}>{skills.map(([k,v])=><div key={k} className="skill"><h3><HeadingText text={k} /></h3><p>{v}</p></div>)}</div></section>
 <section id="contact" className="wrap section contact"><Label>Contact</Label><h2><HeadingText text="Let’s talk." /></h2><p>For project questions and collaborations, find me on {profile.email?'email or GitHub':'GitHub'}.</p><div className="actions">{profile.email&&<a className="button bright" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(profile.email)} target="_blank" rel="noopener noreferrer">{profile.email} <ArrowRight size={16}/></a>}<a className="button bright" href={profile.github}>GitHub profile <ArrowUpRight size={16}/></a>{profile.linkedin&&<a className="quiet" href={profile.linkedin}>LinkedIn <ArrowUpRight size={15}/></a>}</div></section></main><footer className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span><a href={profile.github}>GitHub ↗</a><a href="#home">Back to top <ArrowUp size={14}/></a></footer>{selected&&<ProjectDialog project={selected} close={()=>setSelected(null)}/>}</>
}
