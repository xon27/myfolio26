import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { markIntroComplete } from '../lib/scrollReveal'

const GREETS = ['Musta', 'Hello', 'Hola', 'Bonjour', 'Hallo', 'Ciao', 'こんにちは', 'Olá', 'مرحبا']
const WORD_HOLD = 0.18

export default function Preloader() {
  const wordRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        width: '100%',
        duration: GREETS.length * WORD_HOLD,
        ease: 'none',
      })

      const tl = gsap.timeline()

      GREETS.forEach((word) => {
        tl.call(() => {
          if (wordRef.current) wordRef.current.textContent = word
        })
        tl.to({}, { duration: WORD_HOLD })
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
      <span id="pre-word" ref={wordRef}>
        Hello
      </span>
      <div id="pre-bar" ref={barRef}></div>
    </div>
  )
}
