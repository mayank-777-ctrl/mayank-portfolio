import {useLayoutEffect, useRef} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useProjectEntrance() {
  const gallery = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = Array.from(gallery.current!.children)
      cards.forEach(card => {
        const artwork = card.querySelector('.study-cover')
        if (artwork) {
          const effects: [string, gsap.TweenVars][] = [
            ['.token-row i', {scaleX: 0.12, transformOrigin: 'left center'}],
            ['.trace-study span', {x: -9, opacity: 0.35}],
            ['.git-study code', {y: 9, opacity: 0.35}],
          ]
          for (const [selector, from] of effects) {
            const steps = artwork.querySelectorAll(selector)
            if (steps.length) gsap.from(steps, {
              ...from, stagger: 0.3, duration: 0.7, ease: 'power2.out',
              scrollTrigger: {trigger: card, start: 'top 92%', end: 'top 48%', scrub: 0.25},
            })
          }
        }
        const reveal = gsap.from(card, {
          paused: true, immediateRender: false, y: 28, rotationX: 5,
          transformPerspective: 900, transformOrigin: '50% 80%',
          duration: 0.7, ease: 'power3.out', clearProps: 'transform,transformOrigin',
        })
        ScrollTrigger.create({trigger: card, start: 'top 96%', once: true,
          onEnter: () => { if (!card.contains(document.activeElement)) reveal.play() },
        })
      })
    })
    return () => motion.revert()
  }, [])
  return gallery
}
