import {useEffect} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export function useSmoothScroll(dialogOpen: boolean) {
  useEffect(() => {
    if (dialogOpen) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined

    const panes = document.querySelectorAll('.nav-curtain i')
    let transition: gsap.core.Timeline | undefined
    function resetTransition() {
      transition?.kill()
      gsap.set(panes, {clearProps: 'transform,opacity'})
    }

    const tick = (seconds: number) => scroll?.raf(seconds * 1000)

    function configure() {
      resetTransition()
      gsap.ticker.remove(tick)
      scroll?.destroy()
      scroll = preference.matches ? undefined : new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.1,
      })
      if (scroll) {
        scroll.on('scroll', () => ScrollTrigger.update())
        gsap.ticker.add(tick)
      }
    }

    function followSection(event: MouseEvent) {
      if (!scroll || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!(link instanceof HTMLAnchorElement) || link.classList.contains('skip')) return
      const section = document.getElementById(link.hash.slice(1))
      if (!section) return
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      section.tabIndex = -1
      section.focus({preventScroll: true})
      resetTransition()
      if (link.closest('nav') && Math.abs(section.getBoundingClientRect().top - 85) > 16) {
        transition = gsap.timeline()
          .fromTo(panes, {xPercent: -110, opacity: 0}, {
            xPercent: 0, opacity: 1, duration: 0.28, stagger: 0.045, ease: 'power2.out',
          })
          .to(panes, {xPercent: 110, opacity: 0, duration: 0.42, stagger: 0.045, ease: 'power2.inOut'})
        const featured = section.id === 'work' || section.id === 'skills'
        scroll.scrollTo(section, {
          duration: featured ? 1.05 : 0.78,
          easing: featured ? t => t * t * (3 - 2 * t) : undefined,
          offset: -85,
        })
      } else {
        scroll.scrollTo(section, {offset: -85})
      }
    }

    configure()
    preference.addEventListener('change', configure)
    document.addEventListener('click', followSection)
    return () => {
      preference.removeEventListener('change', configure)
      document.removeEventListener('click', followSection)
      resetTransition()
      gsap.ticker.remove(tick)
      scroll?.destroy()
    }
  }, [dialogOpen])
}
