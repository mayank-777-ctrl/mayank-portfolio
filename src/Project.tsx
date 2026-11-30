import {HeadingText} from './HeadingText'
import {useLayoutEffect,useRef} from 'react'
import {ArrowUpRight, Compass, X} from 'lucide-react'
import {gsap} from 'gsap'
import {projects} from './content'
type Project = typeof projects[number]
export function popProjectCard(card: HTMLButtonElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.getTweensOf(card).forEach(tween => tween.kill())
  gsap.fromTo(card, {scale: 0.985}, {
    scale: 1, duration: 0.46, ease: 'back.out(3.4)', clearProps: 'transform',
  })
}

export function ProjectCover({index}:{index:number}){
 const views = [
   <div className="token-study"><span>Next token</span>{['model', 'system', 'signal'].map((token, i) =>
     <div className="token-row" key={token}><code>{token}</code><i style={{width: [108, 67, 32][i]}}/></div>)}</div>,
   <div className="trace-study">{['Retrieve', 'Generate', 'Evaluate'].map(step =>
     <span key={step}><i/>{step}</span>)}</div>,
   <div className="git-study"><span>HEAD → main</span><code>commit</code><code>tree</code><code>blob</code></div>,
   <div className="travel-study"><Compass size={28}/><strong>Wanderlust Travels</strong></div>,
 ]
 return <div className={'cover study-cover study-'+index} aria-hidden="true"><div className="study-window">{views[index]}</div></div>
}
export function ProjectDialog({project,close}:{project:Project,close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 useLayoutEffect(() => {
   const panel = ref.current!
   panel.showModal()
   const motion = gsap.matchMedia()
   motion.add('(prefers-reduced-motion: no-preference)', () => {
     gsap.timeline({defaults: {ease: 'power3.out'}})
       .from(panel, {y: 16, scale: 0.98, duration: 0.32, clearProps: 'transform'})
       .from(panel.querySelectorAll('.dialog-body > h2, .dialog-body > p, .dialog-body > dl'),
         {y: 7, opacity: 0, stagger: 0.045, duration: 0.22, clearProps: 'transform,opacity'}, 0.07)
   })
   return () => { motion.revert(); panel.close() }
 }, [])
 return <dialog ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}} aria-labelledby="project-title"><div className="dialog-body"><button className="dismiss" aria-label="Close project" onClick={close}><X/></button><ProjectCover index={projects.indexOf(project)}/><small>{project.category}</small><h2 id="project-title"><HeadingText text={project.name} /></h2><p>{project.detail}</p><dl><dt>Role</dt><dd>{project.role}</dd><dt>Tools</dt><dd>{project.tech}</dd></dl><a className="button bright" href={project.url}>Open live project <ArrowUpRight size={16}/></a></div></dialog>
}
