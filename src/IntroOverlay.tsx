import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'

const FULL_NAME = 'Mayank Gupta'

export function IntroOverlay() {
  const [done, setDone] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [count, setCount] = useState(0)
  const backRef = useRef<HTMLDivElement>(null)
  const frontRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (done) return
    document.body.style.overflow = 'hidden'
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setCount(i)
      if (i >= FULL_NAME.length) {
        window.clearInterval(timer)
        const tl = gsap.timeline({
          delay: 0.55,
          onComplete: () => {
            document.body.style.overflow = ''
            setDone(true)
          },
        })
        tl.to(contentRef.current, { opacity: 0, scale: 1.03, filter: 'blur(8px)', duration: 0.5, ease: 'power2.out' })
          .to(frontRef.current, { opacity: 0, duration: 0.72, ease: 'power2.inOut' }, '-=0.22')
          .to(backRef.current, { opacity: 0, duration: 0.85, ease: 'power2.inOut' }, '-=0.5')
      }
    }, 70)

    return () => {
      window.clearInterval(timer)
      document.body.style.overflow = ''
    }
  }, [done])

  if (done) return null

  const typed = FULL_NAME.slice(0, count)
  const first = typed.slice(0, 7)
  const last = typed.slice(7)

  return (
    <div className="intro-overlay" aria-hidden="true">
      <div ref={backRef} className="intro-layer intro-layer--back" />
      <div ref={frontRef} className="intro-layer intro-layer--front" />
      <div ref={contentRef} className="intro-content">
        <div className="intro-signature">
          <span>{first}</span>
          {last && <em>{last}</em>}
          <i className="intro-cursor" />
        </div>
        <p className="intro-subtitle">AI &amp; ML Developer · Exploring Language Models</p>
      </div>
    </div>
  )
}
