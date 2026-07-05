import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { markIntroComplete } from '../lib/scrollReveal'

const GREETS = ['Musta','Hello', 'Hola', 'Bonjour', 'Hallo', 'Ciao', 'こんにちは', 'Olá', 'مرحبا']

export default function Preloader() {
  const wordRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        width: '100%',
        duration: GREETS.length * 0.42,
        ease: 'none',
      })

      const tl = gsap.timeline()

      GREETS.forEach((word, idx) => {
        tl.call(() => {
          wordRef.current.textContent = word
        })
        tl.fromTo(
          wordRef.current,
          { y: '55%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.24, ease: 'power3.out' }
        )
        tl.to(wordRef.current, {
          y: '-55%',
          opacity: 0,
          duration: 0.2,
          ease: 'power3.in',
          delay: idx === GREETS.length - 1 ? 0.35 : 0.16,
        })
      })

      tl.call(() => {
        gsap.to('#preloader', {
          yPercent: -100,
          duration: 0.85,
          ease: 'power4.inOut',
          delay: 0.05,
        })
        gsap.to('#hero [data-reveal-intro] .h-inner', {
          y: '0%',
          stagger: 0.08,
          duration: 1,
          ease: 'power4.out',
          delay: 0.3,
          onComplete: () => {
            markIntroComplete()
            window.dispatchEvent(new CustomEvent('folio:intro-complete'))
          },
        })
        gsap.to('#nav', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.4,
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div id="preloader">
      <span id="pre-word" ref={wordRef}>Hello</span>
      <div id="pre-bar" ref={barRef}></div>
    </div>
  )
}