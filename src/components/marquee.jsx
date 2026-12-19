import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MARQUEE_WORDS } from '../data/marquee'

gsap.registerPlugin(ScrollTrigger)

export default function Marquee() {
  const stripRef = useRef(null)

  useEffect(() => {
    const inner = stripRef.current
    if (!inner) return

    const ctx = gsap.context(() => {
      const loop = gsap.fromTo(
        inner,
        { x: 0 },
        {
          x: '-50%',
          duration: 32,
          ease: 'none',
          repeat: -1,
          immediateRender: true,
        }
      )

      loop.timeScale(1)
      loop.play()

      let scale = 1
      let scaleTween

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const nextScale = self.direction === 1 ? -1 : 1
          if (nextScale === scale) return
          scale = nextScale
          scaleTween?.kill()
          scaleTween = gsap.to(loop, {
            timeScale: nextScale,
            duration: 0.7,
            ease: 'power2.out',
          })
        },
      })
    })

    return () => ctx.revert()
  }, [])

  const items = []
  for (let i = 0; i < 4; i++) {
    MARQUEE_WORDS.forEach((w) => {
      items.push(
        <span key={`${i}-${w}`}>{w}</span>,
        <span key={`${i}-${w}-dot`} className="dot">
          —
        </span>
      )
    })
  }

  return (
    <div className="strip">
      <div className="strip-inner" ref={stripRef}>
        {items}
      </div>
    </div>
  )
}
